import { ServicePage, serviceMetadata, serviceParams, type ServicePageProps } from "@/components/pages/ServicePage";

export function generateStaticParams() {
  return serviceParams("fm");
}

export function generateMetadata(props: ServicePageProps) {
  return serviceMetadata("fm", props);
}

export default function FmService({ params }: ServicePageProps) {
  return <ServicePage division="fm" params={params} />;
}
