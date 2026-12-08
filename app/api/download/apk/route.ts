import {
  ANDROID_APK_DOWNLOAD_URL,
  ANDROID_APK_FILE_NAME,
} from "@/lib/app-download";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const APK_TYPE = "application/vnd.android.package-archive";

function unavailable(status: 404 | 416 | 502) {
  const message =
    status === 404
      ? "This app version is not available yet."
      : status === 416
        ? "Range not satisfiable."
        : "The APK download is temporarily unavailable.";
  return new Response(message, {
    status,
    headers: { "cache-control": "no-store", "content-type": "text/plain; charset=utf-8" },
  });
}

/**
 * Streams the release APK through our own origin so the download button can
 * read `content-length`, report real progress and know when the file finished.
 * GitHub release assets send no CORS headers, which is why a direct fetch from
 * the page could never measure progress.
 */
export async function GET(request: Request) {
  const range = request.headers.get("range");

  let upstream: Response;
  try {
    upstream = await fetch(ANDROID_APK_DOWNLOAD_URL, {
      headers: {
        accept: "application/octet-stream",
        ...(range ? { range } : {}),
      },
      redirect: "follow",
      cache: "no-store",
    });
  } catch {
    return unavailable(502);
  }

  if (!upstream.ok || !upstream.body) {
    // Keep 404/416 honest so the client can show the right message.
    return unavailable(upstream.status === 404 ? 404 : upstream.status === 416 ? 416 : 502);
  }

  const upstreamType = upstream.headers.get("content-type") || "";
  if (upstreamType.includes("text/html")) {
    // Never hand an HTML error/landing page to the client as an APK.
    return unavailable(502);
  }

  const headers = new Headers();
  headers.set("content-type", upstream.headers.get("content-type") || APK_TYPE);
  headers.set("content-disposition", `attachment; filename="${ANDROID_APK_FILE_NAME}"`);
  headers.set("accept-ranges", "bytes");
  // no-transform stops Next's compression from stripping content-length.
  headers.set("cache-control", "no-transform, no-store");

  const encoding = upstream.headers.get("content-encoding");
  const length =
    !encoding || encoding === "identity" ? upstream.headers.get("content-length") : null;
  if (length) headers.set("content-length", length);

  const contentRange = upstream.headers.get("content-range");
  if (contentRange) headers.set("content-range", contentRange);

  const etag = upstream.headers.get("etag");
  if (etag) headers.set("etag", etag);

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  });
}
