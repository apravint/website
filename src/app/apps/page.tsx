import type { Metadata } from "next";
import AppsView from "@/components/AppsView";

export const metadata: Metadata = {
  alternates: { canonical: "/apps/" },
  title: "Android apps: Tamil literature, utilities and travel guides",
  description:
    "Android apps by Pravin Tamilan on Google Play: Thirukkural, Tamil poems, Bhakti, Gita, Bible, Quran, Panchangam, Health A–Z and the Desk Clock timers.",
};

export default function Page() {
  return <AppsView />;
}
