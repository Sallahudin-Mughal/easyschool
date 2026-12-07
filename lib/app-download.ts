export const ANDROID_APK_DOWNLOAD_URL =
  "https://github.com/Sallahudin-Mughal/easy-school/releases/download/v1.0.0/easyschool-v1.0.0.apk";

export const ANDROID_APK_VERSION = "v1.0.0";
export const ANDROID_APK_SIZE = "110 MB";
export const ANDROID_APK_MIN_ANDROID = "Android 8.0+";

export function isApkDownloadConfigured() {
  return (
    !ANDROID_APK_DOWNLOAD_URL.includes("REPLACE-WITH-YOUR-APK-DOWNLOAD-LINK") &&
    ANDROID_APK_DOWNLOAD_URL.startsWith("https://")
  );
}
