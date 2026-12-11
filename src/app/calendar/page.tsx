import type { Metadata } from "next";
import CalendarView from "@/components/CalendarView";

export const metadata: Metadata = {
  alternates: { canonical: "/calendar/" },
  title: "Tamil Calendar: Tamil dates, holidays and daily timings",
  description: "A monthly calendar with Tamil dates, the Tamil year name, fixed-date holidays and approximate daily timings.",
};

export default function Page() {
  return <CalendarView />;
}
