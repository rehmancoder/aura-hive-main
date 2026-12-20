import { AboutPage, aboutMetadata } from "@/components/pages/AboutPage";

export const metadata = aboutMetadata("fm");

export default function FmAbout() {
  return <AboutPage division="fm" />;
}
