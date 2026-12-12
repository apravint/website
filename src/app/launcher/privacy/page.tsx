import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "IRAM Launcher — Privacy Policy",
  description: "Privacy policy for IRAM Launcher, an Android home screen app by Pravin Tamilan on Google Play.",
  alternates: { canonical: "/launcher/privacy/" },
};

const EMAIL = "apravint@gmail.com";

/** Linked from IRAM Launcher's Google Play listing. Kept static so store reviewers can read it. */
export default function LauncherPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">IRAM Launcher — Privacy Policy</h1>
        <p className="mt-3 text-muted">For IRAM Launcher (com.apravint.iramlauncher), an Android home screen app by Pravin Tamilan.</p>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: December 12, 2026</p>
          <p>
            IRAM Launcher is a free home screen app with an optional one-time Pro purchase. It has no accounts and no
            sign-in, and it does not collect your name, email, contacts, location, photos or files. The optional
            contacts search described below reads your contacts on your phone only; they are never sent anywhere.
          </p>

          <h2>Your apps</h2>
          <p>
            To show your home screen, the launcher reads the list of apps on your phone that have an icon, with
            their names and icons. This list is used only on your phone to display and open your apps. It is never
            sent to us or to anyone else.
          </p>

          <h2>What stays on your phone</h2>
          <p>
            Your pinned apps and folders, recently opened apps, chosen style, theme and icon pack, your home screen
            widgets, your gesture and one-handed settings, the apps you chose for focus mode, and any theme trial are
            stored only on your phone. They are never sent to us. Uninstalling the app deletes
            them.
          </p>

          <h2>Widgets and icon packs</h2>
          <p>
            Home screen widgets you add are shown by the launcher but run by the app that made them, under that
            app&apos;s own privacy policy. When you add a widget, Android may ask you to allow the launcher to show
            it. If you choose an icon pack, the launcher reads that pack&apos;s icons on your phone; nothing is sent
            anywhere.
          </p>

          <h2>Notification dots</h2>
          <p>
            IRAM Launcher has an optional &quot;Notification dots&quot; setting, off by default, that puts a dot on
            apps that have notifications waiting. If you turn it on, Android asks you to give the launcher
            notification access. The launcher uses this only to know which apps have notifications. It does not
            read, store or share what your notifications say, and nothing about your notifications leaves your
            phone. You can turn notification access off at any time in your phone&apos;s settings.
          </p>

          <h2>Search</h2>
          <p>
            The search box finds apps, your phone&apos;s settings screens and app shortcuts on your phone, and works
            out simple sums on your phone. If you set a timer or an alarm from search, it is handed to your
            phone&apos;s clock app. If you tap &quot;Search the web&quot; or &quot;Google Play&quot;, your search text
            is handed to the browser, search app or Play Store you choose, under that app&apos;s privacy policy. The
            launcher does not send or keep your searches.
          </p>

          <h2>Contacts search</h2>
          <p>
            IRAM Launcher has an optional &quot;Search contacts&quot; setting, off by default. If you turn it on, the
            app first explains what it does, then Android asks you to allow the launcher to read your contacts. The
            launcher then reads only the names and phone numbers that match what you type, on your phone, to show
            them in search with buttons to call or message. Calling and messaging open your phone&apos;s own phone
            and messages apps. Your contacts are never stored by the launcher, never sent to us or to anyone else,
            and never used for ads. You can turn the setting off at any time, and remove the launcher&apos;s
            contacts permission in your phone&apos;s settings.
          </p>

          <h2>Ratings</h2>
          <p>
            After you have used the launcher for a while, it may once ask Google Play to show its rating dialog.
            Ratings and reviews are handled by Google Play.
          </p>

          <h2>Accessibility service (double-tap to lock)</h2>
          <p>
            IRAM Launcher can lock the phone when you double-tap the home screen, if you choose &quot;Lock
            screen&quot; for double-tap in its Gestures settings (off by default). Android only lets a
            home screen app lock the phone through an accessibility service, so if you turn this on, the app asks
            you to enable &quot;IRAM Launcher: double-tap to lock&quot; in your phone&apos;s accessibility settings. (This setting is not
            in every version of the app.)
            The service is used only to lock your screen when you double-tap an empty part of the home screen. It
            does not receive accessibility events, cannot read what is on your screen, and does not collect, store or
            share any information. You can turn it off at any time in your phone&apos;s accessibility settings.
          </p>

          <h2>Ads</h2>
          <p>
            The free version shows a small banner ad in the quick settings and theme screens, never on the home
            screen itself, and offers an optional ad you can watch to try a Pro theme for 24 hours. Ads are provided
            by Google AdMob, which may collect and use your device&apos;s advertising ID, IP address and information
            about how ads are shown and tapped, to serve and measure ads. In the European Economic Area, the UK and
            Switzerland the app asks for your consent first, and you can change your choice later under &quot;Ad
            privacy choices&quot; in the app&apos;s quick settings. You can also reset or delete your advertising ID
            in your phone&apos;s settings. See{" "}
            <a className="text-accent hover:underline" href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from apps that use its services
            </a>
            . With Pro, no ads are loaded.
          </p>

          <h2>Purchases</h2>
          <p>
            Pro is bought through Google Play. Google handles the payment; we never see your card or payment
            details. The app only asks Google Play whether this Google account owns Pro, so Pro can be restored on a
            new phone.
          </p>

          <h2>System settings</h2>
          <p>
            The quick settings buttons open your phone&apos;s own settings screens (such as Internet, Bluetooth and
            Display). The launcher does not read or change those settings itself. &quot;More apps&quot; opens our
            other apps&apos; pages on Google Play.
          </p>

          <h2>Children</h2>
          <p>
            The app is meant for adults and is not directed at children under 13. We do not knowingly collect
            information from children.
          </p>

          <h2>Changes</h2>
          <p>If this policy changes, the new version will be posted on this page with a new date.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy:{" "}
            <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">
              {EMAIL}
            </a>
            .
          </p>
        </article>
      </div>
    </Page>
  );
}
