import { Suspense } from "react";
import { Confirmation } from "./Confirmation";

export default function Page({ params }: PageProps<"/book/confirmation/[bookingId]">) {
  return <Suspense>{params.then(({ bookingId }) => <Confirmation id={bookingId} />)}</Suspense>;
}
