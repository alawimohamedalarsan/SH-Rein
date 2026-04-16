import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "SH-REIN - Professionelle Reinigungsdienste in Schleswig-Holstein",
  description = "SH-REIN: Ihr zuverlässiger Reinigungsdienst in Heide, Büsum, Tönning & ganz Schleswig-Holstein. ✓ Hotels ✓ Büros ✓ Winterdienst ✓ Sie bestimmen den Preis! ☎ 0155 63277974",
  keywords = "Reinigungsdienst Heide, Reinigungsfirma Schleswig-Holstein, Hotelreinigung Büsum, Büroreinigung Tönning, Winterdienst Sankt Peter-Ording, Fensterreinigung Wesselburen, Hausmeisterservice Meldorf, Gebäudereinigung Friedrichstadt",
  canonical = "https://sh-rein.de",
  type = "website"
}) => {
  return (
    <Helmet>
      {/* Google Search Console Verification */}
      <meta name="google-site-verification" content="AFH9bqA6uqa5poe76ZJ10tZX0wye7S0guzT4l5zSj58" />
      
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png" />
      <meta property="og:locale" content="de_DE" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content="https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png" />
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="German" />
      <meta name="geo.region" content="DE-SH" />
      <meta name="geo.placename" content="Heide" />
      <meta name="geo.position" content="54.1953;9.0947" />
      <meta name="ICBM" content="54.1953, 9.0947" />
      
      {/* Contact Information */}
      <meta name="contact" content="info@sh-rein.de" />
      <meta name="author" content="SH-REIN Reinigungsdienste" />
      <meta name="url" content="https://www.sh-rein.de" />
      
      {/* Schema.org LocalBusiness */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "SH-REIN Reinigungsdienste",
          "image": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "logo": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "@id": "https://www.sh-rein.de",
          "url": "https://www.sh-rein.de",
          "telephone": "+4915563277974",
          "email": "info@sh-rein.de",
          "priceRange": "€€",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Weddingstedter Str. 46",
            "addressLocality": "Heide",
            "postalCode": "25746",
            "addressRegion": "Schleswig-Holstein",
            "addressCountry": "DE"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 54.1953,
            "longitude": 9.0947
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
          },
          "sameAs": [
            "https://business.google.com/sh-rein"
          ],
          "areaServed": [
            "Heide",
            "Büsum",
            "Tönning",
            "Sankt Peter-Ording",
            "Wesselburen",
            "Meldorf",
            "Friedrichstadt"
          ],
          "description": description
        })}
      </script>
      
      {/* Schema.org Organization for Logo */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "SH-REIN",
          "alternateName": "SH-REIN Reinigungsdienste",
          "url": "https://www.sh-rein.de",
          "logo": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "image": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+4915563277974",
            "contactType": "customer service",
            "email": "info@sh-rein.de",
            "areaServed": "DE",
            "availableLanguage": ["German", "Arabic"]
          },
          "sameAs": [
            "https://business.google.com/sh-rein"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
