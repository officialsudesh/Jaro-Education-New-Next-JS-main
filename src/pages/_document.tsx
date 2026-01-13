// import { Html, Head, Main, NextScript } from "next/document";
// import Script from "next/script";

// export default function Document() {
//   return (
//     <Html lang="en">
//       <Head>

//         <!-- Google Tag Manager -->
// <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
// new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
// j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
// 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
// })(window,document,'script','dataLayer','GTM-5F6L4R7');</script>
// <!-- End Google Tag Manager -->

// <!-- Google Tag Manager (noscript) -->
// <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5F6L4R7"
// height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
// <!-- End Google Tag Manager (noscript) --></body>

//  {/* Optional: Tawk.to Script */}
//       <Script
//         id="tawk-to"
//         strategy="afterInteractive"
//         dangerouslySetInnerHTML={{
//           __html: `
//             var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
//             (function () {
//               var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
//               s1.async = true;
//               s1.src = 'https://embed.tawk.to/659e23e68d261e1b5f515d8a/1hjorofh5';
//               s1.charset = 'UTF-8';
//               s1.setAttribute('crossorigin', '*');
//               s0.parentNode.insertBefore(s1, s0);
//             })();
//           `,
//         }}
//       />
//       </Head>

//       <body>
//         <Main />
//         <NextScript />
//       </body>
//     </Html>
//   );
// }

import {Html, Head, Main, NextScript} from "next/document";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Preload fonts, favicons, etc. can go here */}

        {/* Google Tag Manager script */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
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
      </Head>

      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5F6L4R7"
            height="0"
            width="0"
            style={{display: "none", visibility: "hidden"}}></iframe>
        </noscript>

        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
