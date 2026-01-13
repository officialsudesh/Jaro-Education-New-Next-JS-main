// import React, {ReactNode} from "react";
// import Head from "next/head";
// // import { useRouter } from "next/router";

// interface MetaSeoProps {
//   children?: ReactNode;
//   title: string;
//   seotitle?: string;
//   description?: string;
//   keywords?: string;
//   image?: string;
//   type?: string;
//   author?: string;
//   twitterHandle?: string;
//   conicalUrl?: string;
// }

// const MetaSeo = ({
//   children,
//   title = "Jaro Education",
//   seotitle = "Jaro Education",
//   description = "Jaro Education official platform for advanced education programs",
//   keywords = "Jaro Education, Online MBA, Executive Education",
//   image = "/jarologo.png",
//   conicalUrl = "https://www.jaroeducation.com",
//   type = "website",
//   author = "Jaro Education",
//   twitterHandle = "https://x.com/jaroeducation",
// }: MetaSeoProps) => {
//   return (
//     <>
//       <Head>
//         <meta charSet="utf-8"></meta>
//         <title>{title}</title>
//         <meta name="description" content={description} />
//         <link rel="canonical" href={conicalUrl} />
//         <meta
//           name="google-site-verification"
//           content="+nxGUDJ4QpAZ5l9Bsjdi102tLVC21AIh5d1Nl23908vVuFHs34="
//         />
//         <meta http-equiv="Content-Type" content={description} charSet="utf-8" />
//         <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />

//         <meta name="rating" content="RTA-5042-1996-1400-1577-RTA" />

//         <meta name="googlebot" content={description} />
//         <meta name="google-site-verification" content={description} />
//         <meta name="google" content="nopagereadaloud" />
//         <meta name="keywords" content={keywords} />
//         {/* Open Google suggest tags */}

//         <meta name="author" content={author} />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         <meta
//           name="robots"
//           content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//         />

//         <link rel="icon" href="/jarologo.png" />

//         {/* Open Graph  */}
//         <meta property="og:type" content={type} />
//         <meta property="og:url" content={conicalUrl} />
//         <meta property="og:title" content={seotitle} />
//         <meta property="og:description" content={description} />
//         <meta property="og:image" content={image} />

//         {/* Twitter */}
//         <meta
//           name="twitter:card"
//           content={twitterHandle || "https://x.com/jaroeducation"}
//         />
//         <meta name="twitter:url" content={conicalUrl} />
//         <meta name="twitter:title" content={seotitle} />
//         <meta name="twitter:description" content={description} />
//         <meta name="twitter:image" content={image} />
//         <meta name="twitter:site" content={twitterHandle} />

//         {/* Mobile web app support */}
//         <meta name="apple-mobile-web-app-capable" content="yes" />
//         <meta name="mobile-web-app-capable" content="yes" />
//         <meta
//           name="apple-mobile-web-app-status-bar-style"
//           content="black-translucent"
//         />
//         <meta name="theme-color" content="#ffffff" />
//       </Head>
//       {children}
//     </>
//   );
// };

// export default MetaSeo;
// import React, {ReactNode} from "react";
// import Head from "next/head";

// interface MetaSeoProps {
//   children?: ReactNode;
//   title: string;
//   seotitle?: string;
//   description?: string;
//   keywords?: string;
//   image?: string;
//   type?: string;
//   author?: string;
//   twitterHandle?: string;
//   conicalUrl?: string;
//   schemaData?: any | string;
//   faqs?: any;
//   articleData?: any;
//   breadcrumbs?: any;
// }

// const MetaSeo = ({
//   children,
//   title = "Jaro Education",
//   seotitle = "Jaro Education",
//   description = "Jaro Education official platform for advanced education programs",
//   keywords = "Jaro Education, Online MBA, Executive Education",
//   image = "/jarologo.png",
//   conicalUrl = "https://www.jaroeducation.com",
//   type = "website",
//   author = "Jaro Education",
//   twitterHandle = "@jaroeducation", // better: use @handle, not URL
//   schemaData,
//   faqs,
//   articleData,
//   breadcrumbs,
// }: MetaSeoProps) => {
//   const schemaString = JSON.stringify(schemaData).replace(
//     /cms\.jaro\.in/g,
//     "jaro.in"
//   );
//   const schema = JSON.parse(schemaString);

//   // --- Base Schema (Website + Organization) ---
//   const baseSchema = [
//     {
//       "@type": "WebSite",
//       "@id": "https://jaro.in/#website",
//       url: "https://jaro.in",
//       name: "Jaro Education",
//     },
//     {
//       "@type": "Organization",
//       "@id": "https://jaro.in/#organization",
//       name: "Jaro Education",
//       url: "https://jaro.in",
//       logo: {
//         "@type": "ImageObject",
//         url: "https://jaro.in/jarologo.png",
//         width: 160,
//         height: 25,
//       },
//       sameAs: [
//         "https://www.facebook.com/JaroEducation/",
//         "https://x.com/jaroeducation",
//         "https://www.instagram.com/jaro_education/",
//         "https://www.youtube.com/user/jaroeducation1",
//         "https://www.linkedin.com/company/jaroeducationofficial/",
//       ],
//     },
//   ];

//   // --- Article Schema ---
//   const articleSchema = articleData
//     ? {
//         "@type": "Article",
//         headline: articleData.headline,
//         author: {
//           "@type": "Article",
//           name: articleData.author || author,
//         },
//         datePublished: articleData.datePublished,
//         dateModified: articleData.dateModified || articleData.datePublished,
//         image: articleData.image ? [articleData.image] : [image],
//         mainEntityOfPage: {
//           "@type": "Article",
//           "@id": conicalUrl,
//         },
//       }
//     : null;

//   // --- FAQ Schema ---
//   const faqSchema =
//     faqs.cards.length > 0
//       ? {
//           "@type": "FAQPage",
//           mainEntity: faqs.cards.map((faq: any) => ({
//             "@type": "Question",
//             name: faq.post_title,
//             acceptedAnswer: {
//               "@type": "Answer",
//               text: faq.content,
//             },
//           })),
//         }
//       : null;
//   // // --- Breadcrumb Schema ---
//   // const breadcrumbSchema =
//   //   breadcrumbs && breadcrumbs.length > 0
//   //     ? {
//   //         "@type": "BreadcrumbList",
//   //         itemListElement: breadcrumbs.map((item, index) => ({
//   //           "@type": "ListItem",
//   //           position: index + 1,
//   //           name: item.name,
//   //           item: item.url,
//   //         })),
//   //       }
//   //     : null;

//   // --- Merge everything ---
//   const mergedSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//       ...baseSchema,
//       ...(articleSchema ? [articleSchema] : []),
//       ...(faqSchema ? [faqSchema] : []),
//       // ...(breadcrumbSchema ? [breadcrumbSchema] : []),
//       ...(schemaData ? [schemaData] : []), // external schema (Yoast, WP, etc.)
//     ],
//   };

//   return (
//     <>
//       <Head>
//         <meta charSet="utf-8" />
//         <title>{title}</title>
//         <meta name="description" content={description} />
//         <link rel="canonical" href={conicalUrl} />
//         <meta
//           name="google-site-verification"
//           content="+nxGUDJ4QpAZ5l9Bsjdi102tLVC21AIh5d1Nl23908vVuFHs34="
//         />

//         <meta name="keywords" content={keywords} />
//         <meta name="author" content={author} />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         {/* <meta
//           name="robots"
//           content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//         /> */}
//         <meta name="robots" content="index, follow" />

//         <link rel="icon" href="/jarologo.png" />

//         {/* Open Graph */}
//         <meta property="og:type" content={type} />
//         <meta property="og:url" content={conicalUrl} />
//         <meta property="og:title" content={seotitle} />
//         <meta property="og:description" content={description} />
//         <meta property="og:image" content={image} />

//         {/* Twitter */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:url" content={conicalUrl} />
//         <meta name="twitter:title" content={seotitle} />
//         <meta name="twitter:description" content={description} />
//         <meta name="twitter:image" content={image} />
//         <meta name="twitter:site" content={twitterHandle} />

//         {/* Mobile web app */}
//         <meta name="apple-mobile-web-app-capable" content="yes" />
//         <meta name="mobile-web-app-capable" content="yes" />
//         <meta
//           name="apple-mobile-web-app-status-bar-style"
//           content="black-translucent"
//         />
//         <meta name="theme-color" content="#ffffff" />
//         {/* Schema & Structured Data from WP  */}
//         {/* {schemaData && (
//           <script
//             type="application/ld+json"
//             dangerouslySetInnerHTML={{__html: JSON.stringify(`${schemaData}`)}}
//           />
//         )} */}
//         {/*
//         <script
//           type="application/ld+json"
//           // dangerouslySetInnerHTML={{__html: }}
//         >
//           {schemaData}
//         </script>

//         {schemaData} */}

//         {schema && (
//           <script
//             type="application/ld+json"
//             dangerouslySetInnerHTML={{
//               __html: JSON.stringify(schema, null, 2),
//             }}
//           />
//         )}
//       </Head>
//       {children}
//     </>
//   );
// };

// export default MetaSeo;

import React, { ReactNode } from "react";
import Head from "next/head";

interface MetaSeoProps {
  children?: ReactNode;
  title?: string;
  seotitle?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
  author?: string;
  twitterHandle?: string;
  conicalUrl?: string;
  schemaData?: any;
  faqs?: any;
  articleData?: {
    headline?: string;
    author?: string;
    description?: string;
    datePublished?: string;
    dateModified?: string;
    image?: string;
  };
}

const MetaSeo = ({
  children,
  title = "Jaro Education",
  seotitle = "Jaro Education",
  description = "Jaro Education official platform for advanced education programs",
  keywords = "Jaro Education, Online MBA, Executive Education",
  image = "https://www.jaroeducation.com/jarologo.png",
  conicalUrl = "https://www.jaroeducation.com",
  // type = "website",
  type = "Article",
  author = "Jaro Education",
  twitterHandle = "@jaroeducation",
  schemaData,
  faqs,
  articleData,
}: MetaSeoProps) => {
  // ===============================
  // WebSite Schema (GLOBAL)
  // ===============================
  const websiteSchema = {
    "@type": "WebSite",
    "@id": "https://www.jaroeducation.com/#website",
    url: "https://www.jaroeducation.com",
    name: seotitle || title,
    description: description,
    publisher: {
      "@id": "https://www.jaroeducation.com/#organization",
    },
  };

  // ===============================
  // Organization Schema (GLOBAL)
  // ===============================
  let organizationSchema = null;

  if (type != "BlogPosting" && type != "Course") {
    organizationSchema = {
      "@type": "Organization",
      "@id": "https://www.jaroeducation.com/#organization",
      name: schemaData || seotitle || title || "Jaro Education",
      description: description,
      url: "https://www.jaroeducation.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.jaroeducation.com/jarologo.png",
        width: 160,
        height: 25,
      },
      sameAs: [
        "https://www.facebook.com/JaroEducation/",
        "https://x.com/jaroeducation",
        "https://www.instagram.com/jaro_education/",
        "https://www.youtube.com/user/jaroeducation1",
        "https://www.linkedin.com/company/jaroeducationofficial/",
      ],
    };
  }

  // ===============================
  // PAGE-LEVEL SCHEMA
  // ===============================
  let articleSchema = null;

  if (type === "BlogPosting" || type === "Article") {
    articleSchema = articleData
      ? {
          "@type": type,
          headline: articleData.headline || seotitle || title,
          description: articleData.description || description,
          image: articleData.image
            ? [articleData.image]
            : ["https://www.jaroeducation.com/jarologo.png"],
          author: {
            "@id": "https://www.jaroeducation.com/#organization",
          },
          publisher: {
            "@id": "https://www.jaroeducation.com/#organization",
          },
          datePublished: new Date(
            articleData.datePublished || new Date(),
          ).toISOString(),
          dateModified: new Date(
            articleData.dateModified || articleData.datePublished || new Date(),
          ).toISOString(),
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": conicalUrl,
          },
        }
      : null;
  } else if (type === "Course") {
    articleSchema = articleData
      ? {
          "@type": "Course",
          name: articleData.headline || seotitle || title,
          description: articleData.description || description,
          image: articleData.image
            ? [articleData.image]
            : ["https://www.jaroeducation.com/jarologo.png"],
          provider: {
            "@id": "https://www.jaroeducation.com/#organization",
          },
        }
      : null;
  } else {
    articleSchema = {
      "@type": type,
      "@id": `${conicalUrl}`,
      name: seotitle || title,
      url: conicalUrl,
      description: description,
      mainEntity: {
        "@id": "https://www.jaroeducation.com/#organization",
      },
    };
  }

  // ===============================
  // FAQ Schema (OPTIONAL)
  // ===============================
  let faqSchema = null;

  if (faqs && (faqs.length > 0 || (faqs.cards && faqs.cards.length > 0))) {
    const faqItems = (
      faqs.cards && faqs.cards.length > 0 ? faqs.cards : faqs
    ).map((faq: any) => ({
      "@type": "Question",
      name: faq.post_title || faq.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.content ? faq.content.replace(/<[^>]*>/g, "") : "",
      },
    }));

    faqSchema = {
      "@type": "FAQPage",
      mainEntity: faqItems,
    };
  }

  // ===============================
  // Breadcrumb Schema
  // ===============================
  const breadcrumbSchema = conicalUrl
    ? (() => {
        try {
          const url = new URL(conicalUrl);
          const baseUrl = `${url.protocol}//${url.host}`;
          const segments = url.pathname.split("/").filter(Boolean);

          const items = segments.map((segment, index) => ({
            "@type": "ListItem",
            position: index + 2,
            name: decodeURIComponent(segment.replace(/-/g, " ")),
            item: `${baseUrl}/${segments.slice(0, index + 1).join("/")}`,
          }));

          return {
            "@type": "BreadcrumbList",
            "@id": `${conicalUrl}#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: baseUrl,
              },
              ...items,
            ],
          };
        } catch {
          return null;
        }
      })()
    : null;

  // ===============================
  // FINAL MERGED SCHEMA
  // ===============================
  const mergedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema,
      organizationSchema,
      ...(articleSchema ? [articleSchema] : []),
      ...(faqSchema ? [faqSchema] : []),
      ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ],
  };

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={conicalUrl} />

        {/* <meta name="keywords" content={keywords} /> */}
        <meta name="author" content={author} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="robots"
          content="index, follow,max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <link rel="icon" href="/jarologo.png" />

        {/* Open Graph */}
        <meta property="og:type" content={type} />
        <meta property="og:url" content={conicalUrl} />
        <meta property="og:title" content={title || description} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={articleData?.image || image} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={conicalUrl} />
        <meta name="twitter:title" content={title || description} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={articleData?.image || image} />
        <meta name="twitter:site" content={twitterHandle} />

        {/* Mobile web app */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="theme-color" content="#ffffff" />

        <meta
          property="article:publisher"
          content="https://www.facebook.com/JaroEducation/"
        />

        {/* schemaData Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(mergedSchema, null, 2),
          }}
        />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5F6L4R7');
          `,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-K4QNSR82R8"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-K4QNSR82R8');
    `,
          }}
        />

        {/* <!-- Google tag (gtag.js) -->  */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-K4QNSR82R8"></script> <script> window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-K4QNSR82R8'); </script> */}
      </Head>

      {children}
    </>
  );
};

export default MetaSeo;
