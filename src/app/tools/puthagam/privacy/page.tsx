import type { Metadata } from "next";
import { Page } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Puthagam — Privacy Policy",
  description: "Privacy policy for Puthagam by Pravin Tamilan on Android.",
  alternates: { canonical: "/tools/puthagam/privacy/" },
};

const EMAIL = "apravint@gmail.com";
const link = "text-accent hover:underline break-all";

/** Linked from Puthagam's Google Play listing. Kept static so store reviewers can read it. */
export default function PuthagamPrivacy() {
  return (
    <Page>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">Puthagam privacy policy</h1>
        <article className="mt-8 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <p className="eyebrow">Last updated: 6 December 2026</p>
          <p>
            Puthagam (&quot;the app&quot;) writes books with an AI service that you choose. This policy explains what
            happens to your data.
          </p>

          <h2>What the developer collects</h2>
          <p>Nothing. The app has no account and the developer runs no server for it.</p>

          <h2>What stays on your phone</h2>
          <ul>
            <li>Your books, their settings and their exported PDF and EPUB files.</li>
            <li>Your AI service API key, kept in Android&apos;s Keystore-backed secure storage.</li>
          </ul>
          <p>Uninstalling the app deletes all of this. Deleting a book in the app deletes its folder.</p>

          <h2>What goes to your AI service</h2>
          <p>
            The book details you type (names, memories, dedication, concept) and the text being written are sent to
            the AI service you choose: Google Gemini, OpenAI, Anthropic, or an Ollama server on your own network. That
            service handles the data under its own terms and privacy policy. On Google Gemini&apos;s free tier, Google
            may use what you send to improve its products; use a paid key if your details are private.
          </p>

          <h2>Ads</h2>
          <p>
            The Library and Settings screens show banner ads from Google AdMob, and a full-screen ad may appear right
            after you export a book (at most once every five minutes). AdMob may collect your device&apos;s advertising
            ID and how you interact with ads. Where the law requires it (for example in the EEA and UK), you are asked
            for consent before any ad is requested, and you can change your choice at any time in Settings → Ad
            privacy choices. No ads are shown while a book is being written or read.
          </p>

          <h2>Reporting content</h2>
          <p>
            If you report a passage, your email app opens with the book type, AI service, model and the passage filled
            in. Nothing is sent unless you press send.
          </p>

          <h2>Children</h2>
          <p>The app is not directed at children under 13.</p>

          <h2>Contact</h2>
          <p>
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
          </p>
        </article>
      </div>
    </Page>
  );
}
