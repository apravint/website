import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Rent Book — Privacy Policy",
  description: "Privacy policy for Rent Book by Pravin Tamilan on Android.",
  alternates: { canonical: "/rentbook/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";

/** Linked from the Rent Book app's Privacy page and its Google Play listing. Kept static so store reviewers can read it. */
export default function RentBookPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Rent Book: Privacy Policy
        </h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 15 December 2026</p>
          <p>
            Rent Book (&quot;the app&quot;, package <code>com.apravint.rentbook</code>)
            is made by Pravin Tamilan. It helps landlords keep track of rent,
            make rent receipts and see the year&apos;s income and expenses. In
            short: your records stay on your phone, and we do not collect them
            or anything else about you.
          </p>

          <h2>What the app stores</h2>
          <ul>
            <li>
              Your properties, tenants (names, phone numbers, rent, deposit and
              agreement dates), payments, charges, expenses, your own details
              for receipts (name, address, phone, PAN) and your signature are
              stored in the app&apos;s own storage on your phone. They are not
              sent to us or to anyone else.
            </li>
            <li>
              A tenant&apos;s ID photo is added only when you choose one. The app
              uses Android&apos;s own photo picker, so it sees only the photo you
              pick.
            </li>
            <li>
              If you have Android backup turned on, Android may include this
              data in your phone&apos;s Google backup, as it does for most apps.
              We cannot see that backup.
            </li>
            <li>
              Uninstalling the app or clearing its data deletes everything it
              stored. Use the app&apos;s backup file first if you want to keep
              your records.
            </li>
          </ul>

          <h2>What leaves your phone</h2>
          <p>
            Nothing leaves your phone unless you send it yourself: a receipt, a
            year report, a CSV file or a backup file goes only to the app or
            person you share it with. The WhatsApp reminder opens WhatsApp with
            a message ready; it is sent only if you press send there.
          </p>

          <h2>Ads, analytics and accounts</h2>
          <p>
            There are no ads, no analytics and no account. The app does not
            use the internet; web links you tap open in your browser. You buy
            the app on Google Play, and Google handles the payment under its
            own terms; we do not receive your payment details.
          </p>

          <h2>Permissions</h2>
          <ul>
            <li>
              Notifications: only if you turn on rent reminders, for a
              reminder on each due day and before an agreement ends.
            </li>
            <li>
              Run at startup and vibrate: so reminders are set again after the
              phone restarts, and can vibrate when they arrive.
            </li>
          </ul>
          <p>
            The app does not ask for camera, storage, location, contacts,
            microphone or internet access.
          </p>

          <h2>Children</h2>
          <p>
            The app is a tool for landlords and is not directed at children
            under 13. It does not knowingly collect their information, and it
            collects no information from anyone.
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
