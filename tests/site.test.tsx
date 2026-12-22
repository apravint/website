import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";

const pathname = "/projects/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

import Header, { NAV } from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import NotFound from "@/app/not-found";
import Home from "@/app/page";
import LauncherPrivacy from "@/app/launcher/privacy/page";
import CityGuidesPrivacy from "@/app/city-guides/privacy/page";
import QrPrivacy from "@/app/tools/qr/privacy/page";
import ScannerPrivacy from "@/app/tools/scanner/privacy/page";
import PuthagamPrivacy from "@/app/tools/puthagam/privacy/page";
import AgePrivacy from "@/app/tools/age/privacy/page";
import PassportPrivacy from "@/app/tools/passport/privacy/page";
import SensiPrivacy from "@/app/sensi/privacy/page";
import TamilWidgetsPrivacy from "@/app/tamilwidgets/privacy/page";
import SiteReportPrivacy from "@/app/sitereport/privacy/page";
import RentBookPrivacy from "@/app/rentbook/privacy/page";

describe("Header", () => {
  it("links to every section in the main navigation", () => {
    render(<Header />);
    const nav = screen.getAllByRole("navigation", { name: "Main" })[0];
    for (const item of NAV) {
      expect(
        within(nav).getByRole("link", { name: item.label }),
      ).toHaveAttribute(
        "href",
        expect.stringMatching(
          new RegExp(`^${item.href.replace(/\/$/, "")}/?$`),
        ),
      );
    }
  });

  it("opens and closes the mobile menu with correct aria-expanded", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("navigation", { name: "Main" })).toHaveLength(1);

    await userEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getAllByRole("navigation", { name: "Main" })).toHaveLength(2);
  });

  it("toggles the colour theme on the document and remembers it", async () => {
    localStorage.clear();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Switch colour theme" });

    await userEvent.click(toggle);
    const first = document.documentElement.dataset.theme;
    expect(["light", "dark"]).toContain(first);
    expect(localStorage.getItem("theme")).toBe(first);

    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).not.toBe(first);
  });

  it("has no axe violations", async () => {
    const { container } = render(<Header />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Footer", () => {
  it("opens external links safely in a new tab", () => {
    render(<Footer />);
    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(screen.getByRole("link", { name: /Privacy/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/legal\/?$/),
    );
  });

  it("has no axe violations", async () => {
    const { container } = render(<Footer />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("NotFound", () => {
  it("offers a way back home", () => {
    render(<NotFound />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Go to the home page" }),
    ).toHaveAttribute("href", "/");
  });
});

describe("Home page", () => {
  it("has a single h1 and links to each section", async () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const href of [
      "/apps/",
      "/thirukkural/",
      "/kavithai/",
      "/calendar/",
      "/markets/",
      "/arcade/",
      "/tv/",
      "/ai/",
    ]) {
      expect(
        container.querySelector(
          `a[href="${href}"], a[href="${href.slice(0, -1)}"]`,
        ),
      ).not.toBeNull();
    }
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("IRAM Launcher privacy policy", () => {
  it("names the app, discloses AdMob and Play Billing, and offers a contact", async () => {
    const { container } = render(<LauncherPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "IRAM Launcher — Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/com\.apravint\.iramlauncher/)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Ads" }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Google AdMob/);
    expect(container).toHaveTextContent(/Pro is bought through Google Play/);
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("City Guides privacy policy", () => {
  it("names the Dubai and Singapore apps, discloses location, fetched data, AdMob and a contact", async () => {
    const { container } = render(<CityGuidesPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "City Guides apps — Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/com\.apravint\.cityguide\.dubai/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/com\.apravint\.cityguide\.singapore/),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Singapore Guide: Offline Map/);
    expect(container).toHaveTextContent(/only on your phone/);
    expect(container).toHaveTextContent(/Open-Meteo/);
    expect(container).toHaveTextContent(/European Central Bank/);
    expect(container).toHaveTextContent(/Google Translate/);
    expect(container).toHaveTextContent(/Google ML Kit/);
    expect(
      screen.getByRole("heading", { level: 2, name: "Ads" }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Google AdMob/);
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("QR Scanner & Maker privacy page", () => {
  it("states what stays on the phone, the camera use and the ads", async () => {
    const { container } = render(<QrPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "QR Scanner & Maker — Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/com\.apravint\.tools\.qr/)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The camera" }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/never sent to us or to anyone else/);
    expect(container).toHaveTextContent(/not backed up/);
    expect(container).toHaveTextContent(/never handles money, PINs or bank details/);
    expect(container).toHaveTextContent(/Ad privacy choices/);
    expect(container).toHaveTextContent(/Google AdMob/);
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Doc Scanner privacy page", () => {
  it("states where scans stay, what ML Kit may send and the ads", async () => {
    const { container } = render(<ScannerPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Doc Scanner: Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.tools.scanner")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Scanning and the camera",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What Google Play services may send to Google",
      }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(
      /The app does not send your scans to us or to anyone else/,
    );
    expect(container).toHaveTextContent(/not included in Android backups/);
    expect(container).toHaveTextContent(/Ad privacy choices/);
    expect(container).toHaveTextContent(/There is no banner/);
    expect(
      screen.getByRole("link", {
        name: "https://developers.google.com/ml-kit/android-data-disclosure",
      }),
    ).toHaveAttribute(
      "href",
      "https://developers.google.com/ml-kit/android-data-disclosure",
    );
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Puthagam privacy page", () => {
  it("states what the developer collects, what goes to the AI service and the ads", async () => {
    const { container } = render(<PuthagamPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Puthagam privacy policy",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What the developer collects",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What goes to your AI service",
      }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 6 December 2026/);
    expect(container).toHaveTextContent(/Keystore-backed secure storage/);
    expect(container).toHaveTextContent(/Ad privacy choices/);
    expect(container).toHaveTextContent(
      /No ads are shown while a book is being written or read/,
    );
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Age Calculator privacy page", () => {
  it("states that dates stay on the phone, what is saved and the ads", async () => {
    const { container } = render(<AgePrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Age Calculator: Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.tools.age")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The dates you enter" }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 6 December 2026/);
    expect(container).toHaveTextContent(
      /The app never sends the dates you enter to us or to anyone else/,
    );
    expect(container).toHaveTextContent(
      /This page covers Age Calculator version 1\.0/,
    );
    expect(
      screen.getByRole("link", {
        name: "https://apravint.github.io/privacy/age/",
      }),
    ).toHaveAttribute("href", "https://apravint.github.io/privacy/age/");
    expect(container).toHaveTextContent(/not included in Android backups/);
    expect(container).toHaveTextContent(
      /one small banner at the bottom of the screen/,
    );
    expect(container).toHaveTextContent(/Ad privacy choices/);
    expect(
      screen.getByRole("link", {
        name: "https://policies.google.com/technologies/partner-sites",
      }),
    ).toHaveAttribute(
      "href",
      "https://policies.google.com/technologies/partner-sites",
    );
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Passport Photo Maker privacy page", () => {
  it("states that photos are processed on the phone, the permissions and the ads", async () => {
    const { container } = render(<PassportPrivacy />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Passport Photo Maker: Privacy Policy",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.tools.passport")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Your photo" }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 12 December 2026/);
    expect(container).toHaveTextContent(/The photo is not uploaded anywhere/);
    expect(container).toHaveTextContent(/does not ask for the camera, storage/);
    expect(container).toHaveTextContent(/Ad privacy choices/);
    expect(
      screen.getByRole("link", {
        name: "https://policies.google.com/technologies/partner-sites",
      }),
    ).toHaveAttribute(
      "href",
      "https://policies.google.com/technologies/partner-sites",
    );
    expect(
      screen.getByRole("link", { name: "apravint@gmail.com" }),
    ).toHaveAttribute("href", "mailto:apravint@gmail.com");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Sensi Pro privacy page", () => {
  it("states that nothing is collected, no ads, no permissions and the backup", () => {
    const { container } = render(<SensiPrivacy />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Sensi Pro: Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.sensi")).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 13 December 2026/);
    expect(container).toHaveTextContent(/collects nothing/);
    expect(container).toHaveTextContent(/no ads, no analytics/);
    expect(container).toHaveTextContent(/does not ask for any permissions/);
    expect(container).toHaveTextContent(/Google backup/);
    expect(screen.getByRole("link", { name: "apravint@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:apravint@gmail.com",
    );
  });
});

describe("Tamil Widgets privacy page", () => {
  it("states that nothing is collected, no location, no permissions and the backup", async () => {
    const { container } = render(<TamilWidgetsPrivacy />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Tamil Widgets: Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.tamilwidgets")).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 13 December 2026/);
    expect(container).toHaveTextContent(/collects nothing/);
    expect(container).toHaveTextContent(/does not use your location/);
    expect(container).toHaveTextContent(/no ads, no analytics/);
    expect(container).toHaveTextContent(/does not ask for any permissions/);
    expect(container).toHaveTextContent(/Google backup/);
    expect(screen.getByRole("link", { name: "apravint@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:apravint@gmail.com",
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Site Report privacy page", () => {
  it("states that projects stay on the phone, no ads, no permissions and the backup", async () => {
    const { container } = render(<SiteReportPrivacy />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Site Report: Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.sitereport")).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 15 December 2026/);
    expect(container).toHaveTextContent(/stay on your phone/);
    expect(container).toHaveTextContent(/no ads, no analytics/);
    expect(container).toHaveTextContent(/Google handles the payment/);
    expect(container).toHaveTextContent(/does not ask for any permissions/);
    expect(container).toHaveTextContent(/Google backup/);
    expect(screen.getByRole("link", { name: "apravint@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:apravint@gmail.com",
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Rent Book privacy page", () => {
  it("states that records stay on the phone, no ads, the reminder permissions and the backup", async () => {
    const { container } = render(<RentBookPrivacy />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Rent Book: Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("com.apravint.rentbook")).toBeInTheDocument();
    expect(container).toHaveTextContent(/Last updated: 15 December 2026/);
    expect(container).toHaveTextContent(/records stay on your phone/);
    expect(container).toHaveTextContent(/no ads, no analytics/);
    expect(container).toHaveTextContent(/Google handles the payment/);
    expect(container).toHaveTextContent(/only if you turn on rent reminders/);
    expect(container).toHaveTextContent(/sent only if you press send/);
    expect(container).toHaveTextContent(/Google backup/);
    expect(screen.getByRole("link", { name: "apravint@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:apravint@gmail.com",
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
