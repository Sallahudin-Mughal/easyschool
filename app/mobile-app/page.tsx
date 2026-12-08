import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownIcon,
  CheckCircleIcon,
  ShieldCheckLineIcon,
  SmartphoneIcon,
} from "@/components/icons";
import {
  ANDROID_APK_DOWNLOAD_URL,
  ANDROID_APK_FILE_NAME,
  ANDROID_APK_MIN_ANDROID,
  ANDROID_APK_SIZE,
  ANDROID_APK_STREAM_PATH,
  ANDROID_APK_VERSION,
  isApkDownloadConfigured,
} from "@/lib/app-download";
import { HeroDashboard } from "@/components/hero-dashboard";
import { ApkDownloadButton } from "@/components/apk-download-button";
import { MobileAppFeatures } from "@/components/mobile-app-features";

export const metadata: Metadata = {
  title: "Download mobile app",
  description:
    "Download the EasySchool Android app for parents and school users. Get attendance, diary, fee and notice updates on your phone.",
};



const installSteps = [
  "Download the APK file on your Android phone.",
  "Open the downloaded file and allow installation from this source if Android asks.",
  "Install EasySchool and sign in with the account provided by your school.",
];

const safetyNotes = [
  "Use only the official EasySchool APK shared by your school.",
  "This Android package is for EasySchool users, not a public app-store listing yet.",
  "If the install is blocked, check Android's \"Install unknown apps\" setting for your browser or Files app.",
];

export default function MobileAppPage() {
  const configured = isApkDownloadConfigured();

  return (
    <main id="main" className="home mobile-app-page">
      <section className="mobile-app-hero" aria-labelledby="mobile-app-title">
        <div className="wrap mobile-app-hero-grid">
          <div className="mobile-app-copy reveal" style={{ ["--reveal-delay" as string]: "40ms" }}>
            <div className="mobile-app-eyebrow-row">
              <span className="eyebrow">Mobile app</span>
              <img
                src="/waving-robo.png"
                alt=""
                aria-hidden="true"
                width={72}
                height={72}
                className="mobile-app-robo-mobile"
              />
            </div>
            <h1 id="mobile-app-title" className="mobile-app-title">
              <span className="mobile-app-title-text">
                EasySchool,
                <br />
                <em>in your pocket.</em>
              </span>
              <img
                src="/mini-robot-mascot.png"
                alt=""
                aria-hidden="true"
                width={180}
                height={180}
                className="mobile-app-mascot-desktop"
              />
            </h1>
            <p className="mobile-app-lede">
              Download the EasySchool Android app to keep attendance, diary,
              notices and fee updates close. Built for schools and families
              using EasySchool.
            </p>

            <div className="mobile-app-actions">
              {configured ? (
                <ApkDownloadButton
                  href={ANDROID_APK_STREAM_PATH}
                  fallbackHref={ANDROID_APK_DOWNLOAD_URL}
                  fileName={ANDROID_APK_FILE_NAME}
                  label="Download Android APK"
                />
              ) : (
                <span className="demo-cta-attention">
                  <Link className="button button-3d demo-cta-button mobile-app-download" href="/contact">
                    Request download link
                    <ArrowDownIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </span>
              )}
              <a className="text-link" href="#install-steps">
                How to install <ArrowDownIcon size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="mobile-app-meta" aria-label="App details">
              <div className="mobile-app-meta-card tone-green">
                <span className="mobile-app-meta-icon" aria-hidden="true">
                  <SmartphoneIcon size={18} />
                </span>
                <div className="mobile-app-meta-copy">
                  <strong>{ANDROID_APK_VERSION}</strong>
                  <small>Version</small>
                </div>
              </div>
              <div className="mobile-app-meta-card tone-amber">
                <span className="mobile-app-meta-icon" aria-hidden="true">
                  <ArrowDownIcon size={18} />
                </span>
                <div className="mobile-app-meta-copy">
                  <strong>{ANDROID_APK_SIZE}</strong>
                  <small>APK size</small>
                </div>
              </div>
              <div className="mobile-app-meta-card tone-sky">
                <span className="mobile-app-meta-icon" aria-hidden="true">
                  <ShieldCheckLineIcon size={18} />
                </span>
                <div className="mobile-app-meta-copy">
                  <strong>{ANDROID_APK_MIN_ANDROID}</strong>
                  <small>Compatible</small>
                </div>
              </div>
            </div>

            {!configured ? (
              <p className="mobile-app-config-note" role="status">
                Download link will be added here once the APK hosting URL is ready.
              </p>
            ) : null}
          </div>

          <div className="mobile-app-visual reveal reveal-scale" style={{ ["--reveal-delay" as string]: "140ms" }}>
            <HeroDashboard />
          </div>
        </div>
      </section>

      <section className="home-section mobile-app-highlights" aria-labelledby="app-highlights-title">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">What you get</span>
              <h2 id="app-highlights-title">The school day, without the chasing.</h2>
            </div>
            <p>
              The app keeps the most useful school updates in one place for the
              people who need them.
            </p>
          </div>

          <MobileAppFeatures />
        </div>
      </section>

      <section className="home-section mobile-app-install" id="install-steps" aria-labelledby="install-title">
        <div className="wrap mobile-app-install-grid">
          <div className="mobile-app-install-card reveal">
            <span className="eyebrow">Install on Android</span>
            <h2 id="install-title">Download and install in minutes.</h2>
            <ol className="mobile-app-steps">
              {installSteps.map((step, index) => (
                <li key={step}>
                  <span className="mobile-app-step-num">0{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mobile-app-safety reveal" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="mobile-app-safety-head">
              <span className="icon-tile tone-clay">
                <ShieldCheckLineIcon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>Before you install</h3>
                <p> A quick check for a smooth install.</p>
              </div>
            </div>
            <ul className="mobile-app-safety-list">
              {safetyNotes.map((note) => (
                <li key={note}>
                  <CheckCircleIcon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="mobile-app-safety-actions">
              {configured ? (
                <ApkDownloadButton
                  href={ANDROID_APK_STREAM_PATH}
                  fallbackHref={ANDROID_APK_DOWNLOAD_URL}
                  fileName={ANDROID_APK_FILE_NAME}
                  label="Download APK"
                  className="apk-download-compact"
                />
              ) : (
                <Link className="button button-3d" href="/contact">
                  Talk to our team
                  <ArrowDownIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
              <p className="mobile-app-file-note">
                Android package - {ANDROID_APK_VERSION} - {ANDROID_APK_SIZE}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
