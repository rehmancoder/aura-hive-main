import { ServicesPage, servicesMetadata } from "@/components/pages/ServicesPage";

export const metadata = servicesMetadata("fm");

export default function FmServices() {
  return <ServicesPage division="fm" />;
}
