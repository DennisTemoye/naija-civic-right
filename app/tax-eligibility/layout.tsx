import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Am I Taxable?",
  description: "Find out if you are required to pay Personal Income Tax in Nigeria. Quick eligibility checker for employed, self-employed, and business owners.",
  keywords: [
    "Am I taxable Nigeria",
    "Tax eligibility Nigeria",
    "Do I pay tax Nigeria",
    "PAYE eligibility",
    "Self-employed tax Nigeria",
    "Direct assessment Nigeria",
  ],
  openGraph: {
    title: "Am I Taxable? | NaijaCivic",
    description: "Find out if you are required to pay Personal Income Tax in Nigeria.",
    url: "https://naijacivic.ng/tax-eligibility",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Am I Taxable? | NaijaCivic",
    description: "Find out if you are required to pay Personal Income Tax in Nigeria.",
  },
};

export default function TaxEligibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
