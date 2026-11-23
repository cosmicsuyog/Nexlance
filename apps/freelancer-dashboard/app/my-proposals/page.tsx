import type { Metadata } from "next";
import { ProposalsDashboard } from "./proposals-dashboard";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "My Proposals | Nexlance",
  description: "Track and manage your freelance proposals.",
};

export default function MyProposalsPage() {
  return (
    <Suspense>
      <ProposalsDashboard />
    </Suspense>
  );
}
