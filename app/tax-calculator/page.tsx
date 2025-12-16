import TaxCalculator from "@/components/TaxCalculator";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PAYE Tax Calculator | NaijaCivic",
  description: "Calculate your Personal Income Tax (PAYE) in Nigeria with 2025 and 2026 rules.",
};

export default function TaxCalculatorPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-neutral-900">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            PAYE Tax Calculator
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Estimate your monthly tax and take-home pay accurately.
          </p>
        </div>
        <TaxCalculator />
      </div>
    </div>
  );
}
