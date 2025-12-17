import CalmMode from "@/components/CalmMode";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "I've Been Stopped",
  description: "Emergency calm scripts and safety tips for road stops in Nigeria. Get immediate help when stopped by Police, FRSC, or VIO. Works offline for your safety.",
  keywords: [
    "Stopped by police Nigeria",
    "Road stop safety tips",
    "What to do when stopped by FRSC",
    "Police harassment Nigeria",
    "Road safety emergency Nigeria",
    "Calm scripts for road stops",
  ],
  openGraph: {
    title: "I've Been Stopped - Emergency Help | NaijaCivic",
    description: "Emergency calm scripts and safety tips for road stops in Nigeria. Get immediate help when stopped by Police, FRSC, or VIO.",
    url: "https://naijacivic.ng/stopped",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "I've Been Stopped - Emergency Help | NaijaCivic",
    description: "Emergency calm scripts and safety tips for road stops in Nigeria.",
  },
};

export default function StoppedPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-red-50/50 dark:bg-red-900/10">
      <div className="max-w-3xl mx-auto">
        <CalmMode />
      </div>
    </div>
  );
}
