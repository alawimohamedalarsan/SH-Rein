import React from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Phone, Mail, MapPin, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const CityPage = ({ 
  cityName, 
  cityNameDe,
  description,
  seoTitle,
  seoDescription,
  landmarks = [],
  surroundingCities = [],
  cityImage = "",
  reviews = []
}) => {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={seoTitle}
        description={seoDescription}
        keywords={`Reinigungsfirma ${cityName}, Gebäudereinigung ${cityName}, Hotelreinigung ${cityName}, Büroreinigung ${cityName}, Reinigungsservice ${cityName}, Hausmeisterservice ${cityName}`}
      />

      {/* Hero Section with City Image */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 overflow-hidden">
        {/* Background City Image */}
        {cityImage && (
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${cityImage})` }}
          ></div>
        )}
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
          {/* Company Logo */}
          <div className="mb-6 flex justify-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png"
              alt="SH-REIN Logo"
              className="h-16 w-auto object-contain"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Reinigungsfirma in {cityName}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Professionelle Reinigungsdienstleistungen direkt in {cityName} und Umgebung
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 px-8 py-6">
                <Phone className="mr-2 h-5 w-5" />
                Jetzt in {cityName} anrufen
              </Button>
            </a>
            <Link to="/kontakt">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-6">
                Kostenloses Angebot
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Warum wir in dieser Stadt */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ihre lokale Reinigungsfirma in {cityName}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {description}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Schnelle Anfahrt</h3>
              <p className="text-gray-600">Wir sind in unter 30 Minuten bei Ihnen in {cityName}</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lokale Expertise</h3>
              <p className="text-gray-600">Wir kennen {cityName} und die besonderen Anforderungen vor Ort</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">💯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">100% Zufriedenheit</h3>
              <p className="text-gray-600">Über 50+ zufriedene Kunden in {cityName}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Unsere Leistungen */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Unsere Reinigungsleistungen in {cityName}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Hotelreinigung & Ferienhausreinigung",
              "Büroreinigung & Gebäudereinigung",
              "Schulreinigung & Kindergartenreinigung",
              "Winterdienst & Schneeräumung",
              "Hausmeisterservice & Reparaturen",
              "Malerarbeiten & Renovierung"
            ].map((service, index) => (
              <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg shadow">
                <CheckCircle2 className="h-6 w-6 text-teal-600 flex-shrink-0" />
                <span className="text-gray-800 font-medium">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bekannte Orte */}
      {landmarks.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Wir reinigen in ganz {cityName}
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {landmarks.map((landmark, index) => (
                <span key={index} className="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">
                  {landmark}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Umgebung - Surrounding Cities */}
      {surroundingCities.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
              Auch in der Umgebung von {cityName}
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Wir sind auch in folgenden Orten für Sie da:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {surroundingCities.map((city, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
                  <MapPin className="h-5 w-5 text-teal-600 mx-auto mb-2" />
                  <p className="text-gray-800 font-medium">{city}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Kundenbewertungen */}
      <section className="py-16 bg-gradient-to-br from-teal-600 to-blue-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Das sagen unsere Kunden in {cityName}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {reviews && reviews.map((review, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < review.stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{review.text}"</p>
                <p className="text-gray-900 font-semibold">- {review.author}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Bereit für eine professionelle Reinigung in {cityName}?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Rufen Sie uns jetzt an und erhalten Sie 30% Rabatt auf Ihre erste Reinigung!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 px-8 py-6 text-lg">
                <Phone className="mr-2 h-5 w-5" />
                0155 63277974
              </Button>
            </a>
            <a href="mailto:info@sh-rein.de">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                <Mail className="mr-2 h-5 w-5" />
                info@sh-rein.de
              </Button>
            </a>
          </div>
          
          <div className="mt-8">
            <p className="text-gray-600 flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-teal-600" />
              Weddingstedter Str. 46, 25746 Heide (Zentrale)
            </p>
          </div>
        </div>
      </section>

      {/* Schema.org LocalBusiness for City */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": `SH-REIN Reinigungsdienste ${cityName}`,
          "image": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "logo": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png",
          "@id": `https://www.sh-rein.de/reinigung-${cityName.toLowerCase().replace(/\s/g, '-')}`,
          "url": `https://www.sh-rein.de/reinigung-${cityName.toLowerCase().replace(/\s/g, '-')}`,
          "telephone": "+4915563277974",
          "email": "info@sh-rein.de",
          "priceRange": "€€",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": cityName,
            "addressRegion": "Schleswig-Holstein",
            "addressCountry": "DE"
          },
          "areaServed": {
            "@type": "City",
            "name": cityName
          },
          "description": seoDescription,
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `Reinigungsdienstleistungen in ${cityName}`,
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": `Hotelreinigung ${cityName}`,
                  "description": `Professionelle Hotelreinigung in ${cityName}`
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": `Büroreinigung ${cityName}`,
                  "description": `Gewerbliche Büroreinigung in ${cityName}`
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": `Gebäudereinigung ${cityName}`,
                  "description": `Professionelle Gebäudereinigung in ${cityName}`
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": `Winterdienst ${cityName}`,
                  "description": `Schneeräumung und Streudienst in ${cityName}`
                }
              }
            ]
          },
          "aggregateRating": reviews && reviews.length > 0 ? {
            "@type": "AggregateRating",
            "ratingValue": (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1),
            "reviewCount": reviews.length,
            "bestRating": "5",
            "worstRating": "1"
          } : undefined
        })}
      </script>
    </div>
  );
};

export default CityPage;
