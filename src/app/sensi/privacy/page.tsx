import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Sensi Pro — Privacy Policy",
  description: "Privacy policy for Sensi Pro by Pravin Tamilan on Android.",
  alternates: { canonical: "/sensi/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";

/** Linked from the Sensi Pro app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function SensiPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Sensi Pro: Privacy Policy
        </h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 13 December 2026</p>
          <p>
            Sensi Pro (&quot;the app&quot;, package <code>com.apravint.sensi</code>)
            is made by Pravin Tamilan. It suggests game sensitivity values from
            your phone and the way you play. In short: the app collects nothing
            and sends nothing to us or anyone else.
          </p>

          <h2>What the app reads</h2>
          <ul>
            <li>
              To work out your values, the app reads your phone&apos;s model,
              memory size, screen size, refresh rate, processor name and Android
              version. This happens on your phone and none of it leaves the
              phone.
            </li>
            <li>
              The swipe test measures how far and how fast you swipe on the
              test screen. The result is used only to adjust your values on the
              phone.
            </li>
          </ul>

          <h2>What the app stores</h2>
          <ul>
            <li>
              Your current set-up, the profiles you save and your language
              choice are stored in the app&apos;s own storage on your phone.
            </li>
            <li>
              If you have Android backup turned on, Android may include this
              data in your phone&apos;s Google backup, as it does for most apps.
              We cannot see that backup.
            </li>
            <li>
              Uninstalling the app or clearing its data deletes everything it
              stored.
            </li>
          </ul>

          <h2>Ads, analytics and accounts</h2>
          <p>
            There are no ads, no analytics and no account. The app does not use
            the internet. You buy the app on Google Play, and Google handles the
            payment under its own terms; we do not receive your payment details.
          </p>

          <h2>Permissions</h2>
          <p>
            The app does not ask for any permissions: no camera, storage,
            location, contacts, microphone or files. When you copy your values
            they go to your phone&apos;s clipboard, and when you share them as
            an image they go only to the app you pick.
          </p>

          <h2>Children</h2>
          <p>
            The app is not directed at children under 13 and does not knowingly
            collect their information. It collects no information from anyone.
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
