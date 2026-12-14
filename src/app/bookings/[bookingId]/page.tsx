import { Suspense } from "react";
import { BookingDetails } from "./BookingDetails";

export default function Page({ params }: PageProps<"/bookings/[bookingId]">) {
  return <Suspense>{params.then(({ bookingId }) => <BookingDetails id={bookingId} />)}</Suspense>;
}
