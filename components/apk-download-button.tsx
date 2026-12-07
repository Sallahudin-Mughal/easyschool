"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownIcon, CheckCircleIcon } from "@/components/icons";

type Props = {
  href: string;
  label?: string;
  className?: string;
};

type Status = "idle" | "downloading" | "done" | "fallback";

function fileNameFromUrl(url: string) {
  try {
    const part = new URL(url).pathname.split("/").filter(Boolean).pop();
    return part || "easyschool-app.apk";
  } catch {
    return "easyschool-app.apk";
  }
}

export function ApkDownloadButton({
  href,
  label = "Download Android APK",
  className = "",
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [indeterminate, setIndeterminate] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const saveBlob = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileNameFromUrl(href);
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const triggerDirectDownload = () => {
    const a = document.createElement("a");
    a.href = href;
    a.rel = "noopener noreferrer";
    a.target = "_blank";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const reset = () => {
    abortRef.current?.abort();
    setProgress(0);
    setIndeterminate(false);
    setStatus("idle");
  };

  const startDownload = async () => {
    if (status === "downloading") return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("downloading");
    setProgress(0);
    setIndeterminate(false);

    try {
      const res = await fetch(href, { signal: controller.signal, mode: "cors" });
      if (!res.ok || !res.body) throw new Error("download-failed");

      const total = Number(res.headers.get("content-length") || 0);
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;

      if (!total) setIndeterminate(true);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.length;
          if (total > 0) {
            setProgress(Math.min(99, Math.round((received / total) * 100)));
          }
        }
      }

      const blob = new Blob(chunks as BlobPart[], {
        type: res.headers.get("content-type") || "application/vnd.android.package-archive",
      });
      saveBlob(blob);
      setProgress(100);
      setIndeterminate(false);
      setStatus("done");
    } catch (err) {
      if (controller.signal.aborted) return;
      // CORS/network fallback: start browser-managed download, but do NOT fake 100%.
      triggerDirectDownload();
      setIndeterminate(true);
      setProgress(0);
      setStatus("fallback");
    }
  };

  if (status !== "idle") {
    const isDone = status === "done";
    const isFallback = status === "fallback";

    return (
      <div
        className={`apk-download-progress ${isDone ? "is-done" : ""} ${isFallback ? "is-fallback" : ""} ${className}`.trim()}
        role="status"
        aria-live="polite"
      >
        <div className="apk-download-progress-head">
          <span className="apk-download-progress-label">
            {isDone ? (
              <>
                <CheckCircleIcon size={18} strokeWidth={1.75} aria-hidden="true" />
                Download complete
              </>
            ) : (
              <>
                <span className="apk-download-spinner" aria-hidden="true" />
                {isFallback ? "Download started in browser" : "Downloading APK..."}
              </>
            )}
          </span>
          {!indeterminate ? <span className="apk-download-progress-pct">{progress}%</span> : null}
        </div>

        <div className="apk-download-track" aria-hidden="true">
          <div
            className={`apk-download-fill ${indeterminate ? "is-indeterminate" : ""}`}
            style={indeterminate ? undefined : { width: `${progress}%` }}
          />
        </div>

        <div className="apk-download-progress-foot">
          <span className="apk-download-progress-note">
            {isDone
              ? "Your APK file has been downloaded."
              : isFallback
                ? "Check your browser\u2019s download bar for the real progress."
                : "Please keep this page open while downloading."}
          </span>
          <button type="button" className="apk-download-again" onClick={isFallback ? startDownload : reset}>
            {isFallback ? "Try again" : "Download again"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <span className="demo-cta-attention apk-download-attention">
      <button
        type="button"
        className="button button-3d demo-cta-button mobile-app-download apk-download-button"
        onClick={startDownload}
      >
        <span className="apk-download-button-label">{label}</span>
        <ArrowDownIcon size={20} strokeWidth={2} aria-hidden="true" className="apk-download-button-icon" />
      </button>
    </span>
  );
}
