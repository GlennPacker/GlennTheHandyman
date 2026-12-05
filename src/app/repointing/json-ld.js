export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Stone and Lime Repointing",
      "provider": {
        "@type": "Organization",
        "email": "glenn@glennthehandyman.eu",
        "name": "Glenn The Handyman",
        "telephone": "+33 7 70 26 20 89",
        "url": "https://glennthehandyman.eu"
      },
      "serviceType": [
        "Stone Wall Repointing",
        "Lime Repointing",
        "Stone Wall Repairs",
        "Pointing Repairs and Patching"
      ],
      "url": "https://glennthehandyman.eu/repointing"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If only certain joints are crumbling or worn, targeted pointing repairs and patching can address problem areas without repointing the entire wall. Full or larger-section repointing makes more sense when mortar across a wall or panel is widely deteriorated."
          },
          "name": "Do I need full repointing or just pointing repairs and patching?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lime is suited to traditional stonework because it works sympathetically with older stone and joints rather than creating a rigid, mismatched finish. Materials are chosen to fit the existing stonework."
          },
          "name": "Why use lime for repointing traditional stone walls?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Alongside repointing, damaged stonework—including holes, missing sections, and localized wear—can be repaired so the wall looks neat and cohesive."
          },
          "name": "Can you repair damaged stones and gaps as well as repointing?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Before-and-after photos can be shared so you can see progress even when you are away from the property."
          },
          "name": "Can you work on a property if I am not there in person?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Get in touch by phone, email, or the contact page to discuss what you need done and arrange to look at the work and provide a quote."
          },
          "name": "How do I get started or ask about a specific wall?"
        }
      ]
    }
  ]
}