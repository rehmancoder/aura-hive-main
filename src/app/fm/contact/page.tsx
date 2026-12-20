import { ContactPage, contactMetadata } from "@/components/pages/ContactPage";

export const metadata = contactMetadata("fm");

export default function FmContact() {
  return <ContactPage division="fm" />;
}
