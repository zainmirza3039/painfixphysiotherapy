import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import type { TeamMember } from "@/data/team";

export function PageLayout({
  children,
  onlineClinician,
}: {
  children: ReactNode;
  onlineClinician?: TeamMember;
}) {
  return (
    <div className="painfix-public-site min-h-screen bg-background">
      <Navbar onlineClinician={onlineClinician} />
      <main>{children}</main>
      <Footer hideClinicDetails={Boolean(onlineClinician)} />
    </div>
  );
}
