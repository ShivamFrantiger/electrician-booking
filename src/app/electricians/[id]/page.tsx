import { notFound } from "next/navigation";
import { electricians, getElectrician } from "@/data/electricians";
import { Profile } from "./Profile";

export const generateStaticParams = () => electricians.map((e) => ({ id: e.id }));

export default async function Page({ params }: PageProps<"/electricians/[id]">) {
  const electrician = getElectrician((await params).id);
  if (!electrician) notFound();
  return <Profile electrician={electrician} />;
}
