import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Tamil Widgets — Privacy Policy",
  description: "Privacy policy for Tamil Widgets by Pravin Tamilan on Android.",
  alternates: { canonical: "/tamilwidgets/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";

/** Linked from the Tamil Widgets app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function TamilWidgetsPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Tamil Widgets: Privacy Policy
        </h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 13 December 2026</p>
          <p>
            Tamil Widgets (&quot;the app&quot;, package{" "}
            <code>com.apravint.tamilwidgets</code>) is made by Pravin Tamilan.
            It puts widgets on your home screen: clocks, the date, the Tamil
            calendar, the day&apos;s panchangam, a Kural each day and festival
            countdowns. In short: the app collects nothing and sends nothing to
            us or anyone else.
          </p>

          <h2>What the app works out</h2>
          <ul>
            <li>
              The panchangam (tithi, nakshatram, sunrise, sunset, Rahu kalam,
              Nalla neram) is calculated on your phone for the city you pick
              from a list. The app does not use your location.
            </li>
            <li>
              Clocks and dates come from your phone&apos;s own clock. The Kural,
              Aathichoodi and festival dates are built into the app.
            </li>
          </ul>

          <h2>What the app stores</h2>
          <ul>
            <li>
              Your city, your language choice, each widget&apos;s shape and
              colours, and the calculated panchangam table are stored in the
              app&apos;s own storage on your phone.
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
            The app does not ask for any permissions: no location, camera,
            storage, contacts, calendar, microphone or files. To change the
            widgets after midnight it sets an ordinary alarm inside Android,
            which needs no permission and sends nothing anywhere.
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
