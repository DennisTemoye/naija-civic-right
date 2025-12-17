import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description: "Legal disclaimer for NaijaCivic. The information provided does not constitute legal advice and is for general informational purposes only. Read our full disclaimer.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Legal Disclaimer | NaijaCivic",
    description: "Legal disclaimer for NaijaCivic Rights platform.",
    url: "https://naijacivic.ng/disclaimer",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1 className="text-3xl font-bold mb-6">Legal Disclaimer</h1>
        
        <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl mb-8">
          <p className="text-yellow-800 dark:text-yellow-200 font-medium">
            IMPORTANT: The information provided on this website does not, and is not intended to, constitute legal advice; instead, all information, content, and materials available on this site are for general informational purposes only.
          </p>
        </div>

        <h2 className="text-xl font-bold mt-8 mb-4">1. No Attorney-Client Relationship</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Use of this website does not create an attorney-client relationship between the reader, user, or browser and website authors or contributors.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">2. Accuracy of Information</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          While we strive to keep the information up to date and correct (e.g., tax rates for 2025/2026, road traffic laws), laws and regulations change frequently. We cannot guarantee that all information on this site is completely current or applicable to your specific situation.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">3. Liability</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          NaijaCivic and its creators expressly disclaim all liability with respect to actions taken or not taken based on any or all the contents of this site. You should contact your attorney or a certified tax professional to obtain advice with respect to any particular legal or tax matter.
        </p>
      </div>
    </div>
  );
}
