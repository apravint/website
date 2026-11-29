import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Doc Scanner — Privacy Policy",
  description: "Privacy policy for Doc Scanner by Pravin Tamilan on Android.",
  alternates: { canonical: "/tools/scanner/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";
const MLKIT_DISCLOSURE = "https://developers.google.com/ml-kit/android-data-disclosure";
const PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";

/** Linked from the Doc Scanner app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function ScannerPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">Doc Scanner: Privacy Policy</h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 28 November 2026</p>
          <p>
            Doc Scanner (&quot;the app&quot;, package <code>com.apravint.tools.scanner</code>) is made by Pravin
            Tamilan. This page explains what the app does with your information. In short: your scans stay on your
            phone until you share or save them.
          </p>

          <h2>Scanning and the camera</h2>
          <p>
            The app itself does not ask for the camera. When you tap Scan, Google Play services opens the camera and
            runs Google&apos;s ML Kit document scanner, which finds the page edges, crops the page and applies any
            filter you choose. The pages are processed on your phone and handed back to the app as a PDF. You can also
            pick pages from your gallery inside Google&apos;s scanner screen; the app only receives the finished PDF.
          </p>
          <p>
            The scanner is part of Google Play services, not of the app. The first time you scan, Google Play services
            may need to download the scanner module once, which needs an internet connection. After that, scanning
            works offline. Phones without Google Play services cannot scan.
          </p>

          <h2>What Google Play services may send to Google</h2>
          <p>
            Google&apos;s ML Kit runs inside Google Play services under Google&apos;s own terms and privacy policy.
            According to Google&apos;s ML Kit data-disclosure page (
            <a className={link} href={MLKIT_DISCLOSURE}>
              {MLKIT_DISCLOSURE}
            </a>
            , read on 28 November 2026), ML Kit may send Google information used for diagnostics and usage analytics,
            such as:
          </p>
          <ul>
            <li>device information (for example manufacturer, model, operating system version and build);</li>
            <li>app information (the app&apos;s package name and version);</li>
            <li>
              identifiers: per-installation identifiers that Google says are not intended to identify a user or a
              physical device, and for some features a device identifier;
            </li>
            <li>
              performance metrics (such as how long the scanner took), API configuration, the size of the input and
              output, the feature version, event types and error codes.
            </li>
          </ul>
          <p>
            Google states that this data is encrypted in transit (HTTPS) and is not transferred to third parties.
            Google&apos;s page does not list the contents of your pages or the PDF among this data. The app does not
            send your scans to us or to anyone else.
          </p>

          <h2>Your scans</h2>
          <ul>
            <li>Scans are kept in the app&apos;s own storage on your phone. Other apps cannot read them.</li>
            <li>
              Scans are not included in Android backups (the app turns backup off), so they are not copied to any cloud
              backup.
            </li>
            <li>
              A scan leaves your phone only when you choose to share it (it goes only to the app you pick) or save it
              (with Android&apos;s &quot;Save to…&quot; picker, to the place you pick).
            </li>
            <li>You can rename or delete any scan at any time. Uninstalling the app also deletes all scans.</li>
            <li>There is no account and no sign-in.</li>
          </ul>

          <h2>Permissions</h2>
          <p>
            The app does not ask for the camera, storage, your location, contacts, microphone or files. It uses the
            internet for ads, and Google Play services uses it to set up the scanner.
          </p>

          <h2>Ads</h2>
          <p>
            The app is free to use and shows ads from Google AdMob. There is no banner. The only ad is a full-screen
            ad, shown at most once every 5 minutes and only after you save or share a PDF, and never the first time
            you open the app. To show ads, the Google Mobile Ads SDK may collect and use your device&apos;s advertising
            ID, approximate location from your IP address, and information about ad interactions. Where the law
            requires it (for example in the European Economic Area and the UK), the app asks for your consent first
            using Google&apos;s consent form. Where this applies, you can change your choice later with &quot;Ad
            privacy choices&quot; on the app&apos;s Privacy page.
          </p>
          <p>
            How Google uses this information:{" "}
            <a className={link} href={PARTNER_SITES}>
              {PARTNER_SITES}
            </a>
          </p>
          <p>
            You can reset or delete your advertising ID in your phone&apos;s Settings, under Google → Ads (or Privacy →
            Ads).
          </p>

          <h2>Children</h2>
          <p>The app is not directed at children under 13 and does not knowingly collect their information.</p>

          <h2>Changes</h2>
          <p>If this policy changes, the new version will be posted on this page with a new date.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy:{" "}
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
          </p>
        </article>
      </div>
    </Page>
  );
}
