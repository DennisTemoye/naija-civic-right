import CalmMode from "@/components/CalmMode";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "I've Been Stopped | NaijaCivic",
  description: "Calm scripts and safety tips for road stops in Nigeria.",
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
