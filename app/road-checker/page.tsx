import RoadChecker from "@/components/RoadChecker";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Road Document Checker",
  description: "Instantly check what documents Police, FRSC, and VIO are legally allowed to request in Nigeria. Know your rights during road stops and avoid illegal harassment.",
  keywords: [
    "FRSC documents required",
    "VIO documents Nigeria",
    "Police road stop documents",
    "Nigerian road documents",
    "What documents do I need for FRSC",
    "Road safety documents Nigeria",
    "Vehicle inspection documents",
  ],
  openGraph: {
    title: "Road Document Checker | NaijaCivic",
    description: "Instantly check what documents Police, FRSC, and VIO are legally allowed to request in Nigeria.",
    url: "https://naijacivic.ng/road-checker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Road Document Checker | NaijaCivic",
    description: "Instantly check what documents Police, FRSC, and VIO are legally allowed to request in Nigeria.",
  },
};

export default function RoadCheckerPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-neutral-900">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Road Document Checker
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Select the agency and your vehicle type to see exactly what you need.
          </p>
        </div>
        <RoadChecker />
      </div>
    </div>
  );
}
