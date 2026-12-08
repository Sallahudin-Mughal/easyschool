export const ANDROID_APK_DOWNLOAD_URL =
  "https://github.com/Sallahudin-Mughal/easyschool/releases/download/Version_1.0.1/easyschool-v1.0.1.apk";

export const ANDROID_APK_VERSION = "v1.0.1";
export const ANDROID_APK_SIZE = "105 MB";
export const ANDROID_APK_FILE_NAME = "easyschool-v1.0.1.apk";
export const ANDROID_APK_MIN_ANDROID = "Android 8.0+";

/**
 * Same-origin streaming endpoint. Browser downloads from GitHub cannot report
 * progress (no CORS headers on release assets), so the APK is streamed through
 * our own origin, which lets the page measure real bytes and completion.
 */
export const ANDROID_APK_STREAM_PATH = "/api/download/apk";

export function isApkDownloadConfigured() {
  return (
    !ANDROID_APK_DOWNLOAD_URL.includes("REPLACE-WITH-YOUR-APK-DOWNLOAD-LINK") &&
    ANDROID_APK_DOWNLOAD_URL.startsWith("https://")
  );
}
