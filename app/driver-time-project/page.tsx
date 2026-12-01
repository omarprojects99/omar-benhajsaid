import type { Metadata } from "next";
import DriverTimeProjectPage from "@/components/ui/DriverTimeProjectPage";

const heroImage = "/Screenshot%202026-12-01%20044334.png";
const description =
  "A full-stack ASP.NET Core and Blazor platform that gives restaurants live driver tracking, automatic return-time estimates and next-order alerts.";

export const metadata: Metadata = {
  title: "DriverTime | Live Delivery Tracking for Restaurants",
  description,
  openGraph: {
    title: "DriverTime | Live Delivery Tracking for Restaurants",
    description,
    type: "article",
    images: [
      {
        url: heroImage,
        alt: "DriverTime landing page introducing live delivery tracking",
      },
    ],
  },
};

export default function DriverTimeProjectRoute() {
  return <DriverTimeProjectPage />;
}
