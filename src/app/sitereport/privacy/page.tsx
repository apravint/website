import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Site Report — Privacy Policy",
  description: "Privacy policy for Site Report by Pravin Tamilan on Android.",
  alternates: { canonical: "/sitereport/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";

/** Linked from the Site Report app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function SiteReportPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Site Report: Privacy Policy
        </h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 13 December 2026</p>
          <p>
            Site Report (&quot;the app&quot;, package <code>com.apravint.sitereport</code>)
            is made by Pravin Tamilan. It lets you record site issues with
            photos, fill checklists and make PDF reports. In short: your
            projects stay on your phone, and we do not collect them or anything
            else about you.
          </p>

          <h2>What the app stores</h2>
          <ul>
            <li>
              Your projects, issues, checklists, photos, signatures, company
              details and logo are stored in the app&apos;s own storage on your
              phone. They are not sent to us or to anyone else.
            </li>
            <li>
              Photos come from your camera or gallery only when you choose to
              add one. The app uses Android&apos;s own camera and photo picker,
              so it sees only the photos you pick.
            </li>
            <li>
              If you have Android backup turned on, Android may include this
              data in your phone&apos;s Google backup, as it does for most apps.
              We cannot see that backup.
            </li>
            <li>
              Uninstalling the app or clearing its data deletes everything it
              stored. Use the app&apos;s backup file first if you want to keep
              your projects.
            </li>
          </ul>

          <h2>What leaves your phone</h2>
          <p>
            Nothing leaves your phone unless you send it yourself: a PDF
            report, a CSV file or a backup file goes only to the app or person
            you share it with.
          </p>

          <h2>Ads, analytics and accounts</h2>
          <p>
            There are no ads, no analytics and no account. The app connects to
            the internet only for Google Play when you buy or restore Site
            Report Pro, and to open web links you tap. Google Play handles the
            payment under its own terms; we do not receive your payment
            details.
          </p>

          <h2>Permissions</h2>
          <p>
            The app asks for no camera, storage, location, contacts or
            microphone permission. The only permissions it uses are the ones
            Google Play purchases need.
          </p>

          <h2>Children</h2>
          <p>
            The app is a work tool and is not directed at children under 13. It
            does not knowingly collect their information, and it collects no
            information from anyone.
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
