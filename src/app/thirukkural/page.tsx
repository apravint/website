import type { Metadata } from "next";
import ThirukkuralView from "@/components/ThirukkuralView";

export const metadata: Metadata = {
  alternates: { canonical: "/thirukkural/" },
  title: "Thirukkural in Tamil and English: all 1,330 couplets",
  description: "Read and search all 1,330 couplets of the Thirukkural with Tamil commentaries and an English translation.",
};

export default function Page() {
  return <ThirukkuralView />;
}
