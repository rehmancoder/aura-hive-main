import { UpcomingServicesPage } from "@/components/fm/UpcomingServicesPage";
import { pageMetadata } from "@/components/pages/shared";
import { fmUpcomingPage, fmUpcomingPath } from "@/lib/fm";

// Not offered yet, so kept out of search results: these services shouldn't be found as if they were available.
export const metadata = {
  ...pageMetadata({ title: fmUpcomingPage.title, description: fmUpcomingPage.description, path: fmUpcomingPath }),
  robots: { index: false, follow: true },
};

export default function FmUpcomingServices() {
  return <UpcomingServicesPage />;
}
