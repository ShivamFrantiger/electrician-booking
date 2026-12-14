import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { ServiceDetails } from "./ServiceDetails";

export const generateStaticParams = () => services.map((s) => ({ serviceId: s.id }));

export default async function Page({ params }: PageProps<"/services/[serviceId]">) {
  const service = getService((await params).serviceId);
  if (!service) notFound();
  return <ServiceDetails service={service} />;
}
