import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about NaijaCivic, a civic-tech initiative empowering everyday Nigerians with knowledge to navigate daily interactions with the state. Our mission is to reduce friction between citizens and authorities through education and transparency.",
  openGraph: {
    title: "About NaijaCivic",
    description: "A civic-tech initiative empowering everyday Nigerians with knowledge to navigate daily interactions with the state.",
    url: "https://naijacivic.ng/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About NaijaCivic",
    description: "A civic-tech initiative empowering everyday Nigerians with knowledge to navigate daily interactions with the state.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1 className="text-3xl font-bold mb-6">About NaijaCivic</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          NaijaCivic is a civic-tech initiative designed to empower everyday Nigerians with the knowledge they need to navigate daily interactions with the state—specifically on the road and regarding taxes.
        </p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          To reduce friction between citizens and authorities through education, transparency, and accessible tools. We believe that when citizens know their rights and responsibilities, society functions better.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why We Built This</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          We noticed that many confrontations on Nigerian roads happen due to a lack of clear information. Drivers don't know what papers are required, and sometimes officials take advantage of this. Similarly, tax calculations can be opaque. We wanted to build a simple, fast, and offline-ready tool to solve these problems.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Contact</h2>
        <p className="text-gray-600 dark:text-gray-300">
          For corrections or suggestions, please reach out to us at <a href="mailto:hello@naijacivic.ng" className="text-civic-green hover:underline">hello@naijacivic.ng</a>.
        </p>
      </div>
    </div>
  );
}
