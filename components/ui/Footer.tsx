export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 py-12 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-civic-green mb-4">NaijaCivic</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Empowering Nigerians with knowledge. Know your rights, pay your tax, and stay safe on the road.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/road-checker" className="hover:text-civic-green">Road Documents</a></li>
              <li><a href="/tax-calculator" className="hover:text-civic-green">Tax Calculator</a></li>
              <li><a href="/stopped" className="hover:text-civic-green">I've Been Stopped</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/disclaimer" className="hover:text-civic-green">Disclaimer</a></li>
              <li><a href="/about" className="hover:text-civic-green">About Us</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-neutral-800 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} NaijaCivic Rights. Built for Nigeria 🇳🇬.</p>
          <p className="mt-2">Not legal advice. Verify with official sources.</p>
        </div>
      </div>
    </footer>
  );
}
