import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "SH-REIN - Reinigungsfirma in Heide, Büsum, Tönning, Sankt Peter-Ording | Schleswig-Holstein",
  description = "SH-REIN: Professionelle Reinigungsfirma in Heide, Büsum, Tönning, Sankt Peter-Ording, Wesselburen, Meldorf & Friedrichstadt. ✓ Hotelreinigung ✓ Büroreinigung ✓ Winterdienst ✓ Malerarbeiten ✓ 24/7 Service ☎ 0155 63277974",
  keywords = "Reinigungsfirma Heide, Reinigungsdienst Büsum, Gebäudereinigung Tönning, Hotelreinigung Sankt Peter-Ording, Büroreinigung Wesselburen, Reinigungsservice Meldorf, Hausmeisterservice Friedrichstadt, Winterdienst Schleswig-Holstein, Schneeräumung Heide, Fensterreinigung Büsum, Treppenhausreinigung Tönning, Malerarbeiten Sankt Peter-Ording, Grundreinigung Wesselburen, Unterhaltsreinigung Meldorf, Baureinigung Friedrichstadt, Reinigungsfirma Schleswig-Holstein",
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
            {
              "@type": "City",
              "name": "Heide",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Büsum",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Tönning",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Sankt Peter-Ording",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Wesselburen",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Meldorf",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "City",
              "name": "Friedrichstadt",
              "containedIn": {
                "@type": "State",
                "name": "Schleswig-Holstein"
              }
            },
            {
              "@type": "State",
              "name": "Schleswig-Holstein"
            }
          ],
          "description": description,
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Reinigungsdienstleistungen",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Hotelreinigung",
                  "description": "Professionelle Reinigung für Hotels und Ferienhäuser"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Büroreinigung",
                  "description": "Gewerbliche Büroreinigung und Gebäudereinigung"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Winterdienst",
                  "description": "Schneeräumung und Streudienst"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Malerarbeiten",
                  "description": "Professionelle Malerarbeiten Innen und Außen"
                }
              }
            ]
          }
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
