import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Passport Photo Maker — Privacy Policy",
  description:
    "Privacy policy for Passport Photo Maker by Pravin Tamilan on Android.",
  alternates: { canonical: "/tools/passport/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";
const PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";

/** Linked from the Passport Photo Maker app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function PassportPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Passport Photo Maker: Privacy Policy
        </h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 12 December 2026</p>
          <p>
            Passport Photo Maker (&quot;the app&quot;, package{" "}
            <code>com.apravint.tools.passport</code>) is made by Pravin Tamilan.
            This page explains what the app does with your information. In
            short: your photo is processed on your phone and never sent to us.
          </p>

          <h2>Your photo</h2>
          <ul>
            <li>
              You take a photo with your phone&apos;s camera app, or pick one
              from your gallery with Android&apos;s photo picker. The app
              receives only the one photo you choose.
            </li>
            <li>
              Removing the background, finding your face and sizing the photo
              all run on your phone, using Google&apos;s ML Kit selfie
              segmentation and face detection models that are built into the
              app. The photo is not uploaded anywhere.
            </li>
            <li>
              The finished photo or print sheet leaves the app only when you
              save it to your gallery or share it (it goes only to the app you
              pick).
            </li>
            <li>
              The app does not keep your photos. It remembers only the photo
              size you last picked. This is stored on your phone and is not
              backed up (the app turns backup off).
            </li>
            <li>There is no account and no sign-in.</li>
          </ul>

          <h2>What ML Kit may send to Google</h2>
          <p>
            ML Kit runs under Google&apos;s own terms and privacy policy.
            According to Google&apos;s ML Kit data-disclosure page (
            <a
              className={link}
              href="https://developers.google.com/ml-kit/android-data-disclosure"
            >
              https://developers.google.com/ml-kit/android-data-disclosure
            </a>
            ), ML Kit may send Google information used for diagnostics and usage
            analytics, such as device information (manufacturer, model,
            operating system version), app information (package name and
            version), per-installation identifiers, performance metrics, API
            configuration and error codes. Google states this data is encrypted
            in transit and is not transferred to third parties. Google&apos;s
            page does not list your images among this data.
          </p>

          <h2>Permissions</h2>
          <p>
            The app does not ask for the camera, storage, your location,
            contacts, microphone or files. &quot;Take photo&quot; opens your
            phone&apos;s own camera app, and &quot;Choose photo&quot; uses
            Android&apos;s photo picker, which shares only the photo you select.
            Saving to the gallery uses Android&apos;s media store. The app uses
            the internet for ads.
          </p>

          <h2>Ads</h2>
          <p>
            The app is free to use and shows ads from Google AdMob: a small
            banner on the photo size list, and a full-screen ad at most once
            every 5 minutes, only after you save or share, and never the first
            time you open the app. No ad is shown while you adjust your photo.
            To show ads, the Google Mobile Ads SDK may collect and use your
            device&apos;s advertising ID, approximate location from your IP
            address, and information about ad interactions. Where the law
            requires it (for example in the European Economic Area and the UK),
            the app asks for your consent first using Google&apos;s consent
            form. Where this applies, you can change your choice later with
            &quot;Ad privacy choices&quot; on the app&apos;s Privacy page.
          </p>
          <p>
            How Google uses this information:{" "}
            <a className={link} href={PARTNER_SITES}>
              {PARTNER_SITES}
            </a>
          </p>
          <p>
            You can reset or delete your advertising ID in your phone&apos;s
            Settings, under Google → Ads (or Privacy → Ads).
          </p>

          <h2>Your photo and official documents</h2>
          <p>
            The app follows the published size and background rules for each
            document. The office that issues your passport or visa decides
            whether it accepts the photo.
          </p>

          <h2>Children</h2>
          <p>
            The app is not directed at children under 13 and does not knowingly
            collect their information.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes, the new version will be posted on this page
            with a new date.
          </p>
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
