import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Age Calculator — Privacy Policy",
  description: "Privacy policy for Age Calculator & Birthday by Pravin Tamilan on Android.",
  alternates: { canonical: "/tools/age/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";
const PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";
const CURRENT_POLICY = "https://apravint.github.io/privacy/age/";

/** Linked from the Privacy page of Age Calculator 1.0. From 1.1 the app and Google Play link to CURRENT_POLICY instead. */
export default function AgePrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">Age Calculator: Privacy Policy</h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="rounded-md border border-line p-4">
            This page covers Age Calculator version 1.0. The current privacy policy, for version 1.1 and later, is
            at{" "}
            <a className={link} href={CURRENT_POLICY}>
              {CURRENT_POLICY}
            </a>
            .
          </p>
          <p className="eyebrow">Last updated: 6 December 2026</p>
          <p>
            Age Calculator (&quot;the app&quot;, package <code>com.apravint.tools.age</code>) is made by Pravin
            Tamilan. This page explains what the app does with your information. In short: the dates you enter stay on
            your phone.
          </p>

          <h2>The dates you enter</h2>
          <ul>
            <li>
              All calculations happen on your phone. The app never sends the dates you enter to us or to anyone else.
            </li>
            <li>
              The app remembers the last date of birth you chose, so the birthday countdown is ready the next time you
              open it. It is kept in the app&apos;s own storage on your phone, which other apps cannot read. Tap ×
              next to the date to forget it. Uninstalling the app also deletes it.
            </li>
            <li>
              Other dates (the &quot;age on&quot; date and the dates in Between dates) are not saved.
            </li>
            <li>
              The app&apos;s data is not included in Android backups (the app turns backup off), so it is not copied
              to any cloud backup.
            </li>
            <li>
              A result leaves your phone only when you choose to copy it (to your clipboard) or share it (only to the
              app you pick).
            </li>
            <li>There is no account and no sign-in.</li>
          </ul>

          <h2>Permissions</h2>
          <p>
            The app does not ask for the camera, storage, your location, contacts, microphone or files. It uses the
            internet only for ads.
          </p>

          <h2>Ads</h2>
          <p>
            The app is free to use and shows ads from Google AdMob: one small banner at the bottom of the screen, and a
            full-screen ad shown at most once every 5 minutes, only after you copy or share a result, and never the
            first time you open the app. To show ads, the Google Mobile Ads SDK may collect and use your device&apos;s
            advertising ID, approximate location from your IP address, and information about ad interactions. Where
            the law requires it (for example in the European Economic Area and the UK), the app asks for your consent
            first using Google&apos;s consent form. Where this applies, you can change your choice later with &quot;Ad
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
