import type { Metadata } from "next";
import AppsView from "@/components/AppsView";

export const metadata: Metadata = {
  alternates: { canonical: "/apps/" },
  title: "Android apps: Tamil literature, utilities and travel guides",
  description:
    "Android apps by Pravin Tamilan on Google Play: Thirukkural, Tamil poems, Bhakti, Gita, Bible, Quran, Panchangam, Health A–Z, Tamil proverbs and baby names, Kamba Ramayanam, the Desk Clock timers, QR and document scanners, Age Calculator, IRAM Launcher, Tamil Widgets, Site Report, Rent Book, and Dubai and Singapore travel guides.",
};

export default function Page() {
  return <AppsView />;
}
