import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Request a seat at Kōgetsu. We offer two seatings nightly for our Edomae omakase experience.",
};

export default function ReserveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
