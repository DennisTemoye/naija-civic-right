import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "NaijaCivic helps you navigate road stops calmly, verify required documents, and calculate your taxes accurately. Know your rights and responsibilities as a Nigerian citizen.",
  openGraph: {
    title: "NaijaCivic - Know Your Rights, Stay Stress-Free on Nigerian Roads",
    description: "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately. Built for Nigerians.",
    url: "https://naijacivic.ng",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NaijaCivic - Know Your Rights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NaijaCivic - Know Your Rights, Stay Stress-Free on Nigerian Roads",
    description: "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately.",
    images: ["/og-image.png"],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-green-50 to-white dark:from-neutral-900 dark:to-neutral-950 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-green-100 text-civic-green text-sm font-bold tracking-wide animate-in fade-in zoom-in duration-500">
            🇳🇬 BUILT FOR NIGERIANS
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            Know Your Rights.<br />
            <span className="text-civic-green">Stay Stress-Free.</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/road-checker" className="civic-button text-lg">
              Check Road Papers
            </Link>
            <Link href="/tax-calculator" className="civic-button-outline text-lg">
              Calculate Tax
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section className="w-full max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <Link href="/road-checker" className="group civic-card hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white">Road Documents</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Instantly check what papers Police, FRSC, or VIO are legally allowed to ask for.
            </p>
          </Link>

          {/* Card 2 */}
          <Link href="/stopped" className="group civic-card hover:shadow-md transition-all duration-300 hover:-translate-y-1 border-red-100 dark:border-red-900/30">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-red-700 dark:text-red-400">I've Been Stopped</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Panic mode. Get calm scripts and safety tips immediately. Works offline.
            </p>
          </Link>

          {/* Card 3 */}
          <Link href="/tax-calculator" className="group civic-card hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white">Tax Calculator</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Accurate PAYE calculation with 2025/2026 rules. Know your take-home pay.
            </p>
          </Link>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full bg-gray-50 dark:bg-neutral-900 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 dark:text-white">Why NaijaCivic?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-civic-green text-white flex items-center justify-center font-bold shrink-0">1</div>
              <div>
                <h4 className="font-bold text-lg mb-2 dark:text-white">No Stress, No Jargon</h4>
                <p className="text-gray-600 dark:text-gray-400">We translate complex laws into simple Nigerian English. No big grammar.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-civic-green text-white flex items-center justify-center font-bold shrink-0">2</div>
              <div>
                <h4 className="font-bold text-lg mb-2 dark:text-white">Works Offline</h4>
                <p className="text-gray-600 dark:text-gray-400">Bad network? No problem. Critical pages load instantly anywhere.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-civic-green text-white flex items-center justify-center font-bold shrink-0">3</div>
              <div>
                <h4 className="font-bold text-lg mb-2 dark:text-white">Respectful Tone</h4>
                <p className="text-gray-600 dark:text-gray-400">We help you de-escalate situations, not fight with officials.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-civic-green text-white flex items-center justify-center font-bold shrink-0">4</div>
              <div>
                <h4 className="font-bold text-lg mb-2 dark:text-white">Up to Date</h4>
                <p className="text-gray-600 dark:text-gray-400">Tax rules and traffic laws are constantly updated for accuracy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
