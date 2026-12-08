"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownIcon,
  CheckCircleIcon,
  CloseIcon,
} from "@/components/icons";

type Props = {
  /** Same-origin streaming endpoint (see app/api/download/apk). */
  href: string;
  /** Direct file URL, offered only when the stream cannot start. */
  fallbackHref?: string;
  fileName?: string;
  label?: string;
  className?: string;
};

type Status = "idle" | "downloading" | "paused" | "done" | "error";

const APK_TYPE = "application/vnd.android.package-archive";
const STALL_MS = 30_000;

class DownloadError extends Error {}

function fallbackName(href: string) {
  try {
    const part = new URL(href, window.location.origin).pathname
      .split("/")
      .filter(Boolean)
      .pop();
    return part && part.includes(".") ? part : "easyschool-app.apk";
  } catch {
    return "easyschool-app.apk";
  }
}

function formatBytes(bytes: number) {
  if (!bytes) return "0 MB";
  if (bytes < 1_000_000) return `${Math.max(1, Math.round(bytes / 1_000))} KB`;
  const mb = bytes / 1_000_000;
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}

function describeResponse(res: Response) {
  if (res.status === 404) {
    return "This app version is not published yet. Please check back soon or contact your school.";
  }
  if (res.status === 416) {
    return "The download could not be resumed. Please start the download again.";
  }
  if (res.status === 429) {
    return "Too many download attempts. Please wait a minute and try again.";
  }
  return `The download could not start (error ${res.status}). Please try again.`;
}

export function ApkDownloadButton({
  href,
  fallbackHref,
  fileName,
  label = "Download Android APK",
  className = "",
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [received, setReceived] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const chunksRef = useRef<Uint8Array[]>([]);
  const receivedRef = useRef(0);
  const pausedRef = useRef(false);
  const runIdRef = useRef(0);
  const stallRef = useRef<number | null>(null);

  const clearStall = () => {
    if (stallRef.current !== null) {
      window.clearTimeout(stallRef.current);
      stallRef.current = null;
    }
  };

  const armStall = (controller: AbortController) => {
    clearStall();
    stallRef.current = window.setTimeout(() => controller.abort("stall"), STALL_MS);
  };

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      if (stallRef.current !== null) window.clearTimeout(stallRef.current);
      abortRef.current?.abort("unmount");
    };
  }, []);

  const saveBlob = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const reset = () => {
    runIdRef.current += 1;
    clearStall();
    pausedRef.current = false;
    abortRef.current?.abort("reset");
    abortRef.current = null;
    chunksRef.current = [];
    receivedRef.current = 0;
    setReceived(0);
    setTotal(0);
    setError("");
    setStatus("idle");
  };

  const pause = () => {
    pausedRef.current = true;
    abortRef.current?.abort("pause");
    setReceived(receivedRef.current);
    setStatus("paused");
  };

  const startDownload = async (resume: boolean) => {
    abortRef.current?.abort("restart");
    const runId = runIdRef.current + 1;
    runIdRef.current = runId;

    const controller = new AbortController();
    abortRef.current = controller;
    pausedRef.current = false;
    setError("");
    setStatus("downloading");

    if (!resume) {
      chunksRef.current = [];
      receivedRef.current = 0;
      setReceived(0);
      setTotal(0);
    }

    try {
      const headers: Record<string, string> = {};
      if (resume && receivedRef.current > 0) {
        headers.range = `bytes=${receivedRef.current}-`;
      }

      const res = await fetch(href, {
        headers,
        signal: controller.signal,
        cache: "no-store",
        credentials: "same-origin",
      });

      if (!res.ok || !res.body) {
        if (res.status === 416) {
          // The saved offset no longer matches the file; retry from the start.
          chunksRef.current = [];
          receivedRef.current = 0;
          setReceived(0);
          setTotal(0);
        }
        throw new DownloadError(describeResponse(res));
      }

      // If the server ignored our resume range, start over from zero.
      if (resume && receivedRef.current > 0 && res.status !== 206) {
        chunksRef.current = [];
        receivedRef.current = 0;
        setReceived(0);
      }

      const length = Number(res.headers.get("content-length") || 0);
      const rangeTotal = res.headers.get("content-range")?.match(/\/(\d+)\s*$/)?.[1];
      const fullTotal = rangeTotal ? Number(rangeTotal) : length;
      setTotal(fullTotal > 0 ? fullTotal : 0);

      const reader = res.body.getReader();
      armStall(controller);
      let paintedAt = performance.now();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.byteLength === 0) continue;

        armStall(controller);
        chunksRef.current.push(value);
        receivedRef.current += value.byteLength;

        const now = performance.now();
        if (now - paintedAt > 100) {
          paintedAt = now;
          setReceived(receivedRef.current);
        }
      }

      if (runId !== runIdRef.current) return;
      clearStall();

      const expected = fullTotal > 0 ? fullTotal : 0;
      if (expected > 0 && receivedRef.current < expected) {
        throw new DownloadError(
          `The download stopped early at ${formatBytes(receivedRef.current)} of ${formatBytes(expected)}. Please try again.`,
        );
      }

      const blob = new Blob(chunksRef.current as BlobPart[], { type: APK_TYPE });
      chunksRef.current = [];
      receivedRef.current = blob.size;
      setReceived(blob.size);
      saveBlob(blob, fileName || fallbackName(href));
      setStatus("done");
    } catch (err) {
      if (runId !== runIdRef.current) return;
      clearStall();

      if (controller.signal.aborted && pausedRef.current) {
        setReceived(receivedRef.current);
        setStatus("paused");
        return;
      }
      if (controller.signal.aborted && controller.signal.reason !== "stall") {
        return;
      }

      setStatus("error");
      if (controller.signal.reason === "stall") {
        setError(
          receivedRef.current > 0
            ? `The connection stalled at ${formatBytes(receivedRef.current)}. Check your internet and try again — your progress is kept.`
            : "The connection stalled before any data arrived. Check your internet and try again.",
        );
      } else if (err instanceof DownloadError) {
        setError(err.message);
      } else {
        setError("Could not reach the download server. Check your internet connection and try again.");
      }
    }
  };

  if (status !== "idle") {
    const isDone = status === "done";
    const isError = status === "error";
    const isPaused = status === "paused";
    const isActive = status === "downloading";
    const percent = total > 0 ? Math.min(100, Math.round((received / total) * 100)) : 0;

    let title = "Downloading APK…";
    if (isPaused) title = "Download paused";
    else if (isDone) title = "Download complete";
    else if (isError) title = "Download failed";

    let note = "Starting download…";
    if (isPaused) {
      note =
        total > 0
          ? `Paused at ${formatBytes(received)} of ${formatBytes(total)}. Your progress is kept — resume to continue.`
          : "Download paused. Your progress is kept — resume to continue.";
    } else if (isDone) {
      note = `${fileName || fallbackName(href)} (${formatBytes(received)}) saved to your device. Open it from Downloads or Files to install.`;
    } else if (isError) {
      note = error;
    } else if (total > 0) {
      note = `${formatBytes(received)} of ${formatBytes(total)} · Keep this page open while downloading.`;
    } else {
      note = "Connecting and receiving the file — keep this page open.";
    }

    return (
      <div
        className={`apk-download-progress is-${status} ${className}`.trim()}
      >
        <div className="apk-download-progress-head">
          <span className="apk-download-progress-label" role="status" aria-live="polite">
            {isDone ? (
              <CheckCircleIcon size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : isError ? (
              <CloseIcon size={18} strokeWidth={1.9} aria-hidden="true" />
            ) : isPaused ? (
              <span className="apk-download-paused-icon" aria-hidden="true" />
            ) : (
              <span className="apk-download-spinner" aria-hidden="true" />
            )}
            {title}
          </span>
          {!isDone && !isError && total > 0 ? (
            <span className="apk-download-progress-pct">{percent}%</span>
          ) : null}
        </div>

        {!isDone && !isError ? (
          <div
            className="apk-download-track"
            role="progressbar"
            aria-label="APK download progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={total > 0 ? percent : undefined}
            aria-valuetext={total > 0 ? `${percent}%` : "Downloading"}
          >
            <div
              className={`apk-download-fill ${total > 0 ? "" : "is-indeterminate"}`.trim()}
              style={total > 0 ? { width: `${percent}%` } : undefined}
            />
          </div>
        ) : null}

        <div className="apk-download-progress-foot">
          <span className="apk-download-progress-note">{note}</span>
          <div className="apk-download-actions">
            {isActive ? (
              <button type="button" className="apk-download-ghost" onClick={pause}>
                Pause
              </button>
            ) : null}
            {isPaused ? (
              <button
                type="button"
                className="apk-download-again"
                onClick={() => startDownload(true)}
              >
                Resume
              </button>
            ) : null}
            {isActive || isPaused ? (
              <button type="button" className="apk-download-ghost" onClick={reset}>
                Cancel
              </button>
            ) : null}
            {isDone ? (
              <button type="button" className="apk-download-again" onClick={reset}>
                Download again
              </button>
            ) : null}
            {isError ? (
              <button
                type="button"
                className="apk-download-again"
                onClick={() => startDownload(receivedRef.current > 0)}
              >
                Try again
              </button>
            ) : null}
            {isError && fallbackHref ? (
              <a
                className="apk-download-ghost"
                href={fallbackHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open direct link
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <span className="demo-cta-attention apk-download-attention">
      <button
        type="button"
        className="button button-3d demo-cta-button mobile-app-download apk-download-button"
        onClick={() => startDownload(false)}
      >
        <span className="apk-download-button-label">{label}</span>
        <ArrowDownIcon size={20} strokeWidth={2} aria-hidden="true" className="apk-download-button-icon" />
      </button>
    </span>
  );
}
