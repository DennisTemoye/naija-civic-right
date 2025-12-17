export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "NaijaCivic",
  "url": "https://naijacivic.ng",
  "logo": "https://naijacivic.ng/logo.png",
  "description": "A civic-tech initiative empowering everyday Nigerians with knowledge to navigate daily interactions with the state.",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "hello@naijacivic.ng",
    "contactType": "Customer Service",
    "areaServed": "NG",
    "availableLanguage": ["en"]
  },
  "sameAs": [
    "https://twitter.com/naijacivic"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "NaijaCivic",
  "url": "https://naijacivic.ng",
  "description": "Know your rights, calculate tax, and stay safe on Nigerian roads.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://naijacivic.ng/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "NaijaCivic",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "NGN"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "150"
  },
  "description": "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately."
};
