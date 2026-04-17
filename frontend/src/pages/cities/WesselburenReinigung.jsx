import React from 'react';
import CityPage from '../CityPage';

const WesselburenReinigung = () => {
  return (
    <CityPage 
      cityName="Wesselburen"
      cityNameDe="Wesselburen"
      seoTitle="SH-REIN Reinigungsdienst Wesselburen | Reinigungsservice Wesselburen"
      seoDescription="🏢 Reinigungsfirma Wesselburen ✓ Büroreinigung ✓ Geschäfte ✓ Wohnungen ✓ Hausmeisterservice ✓ Faire Preise ☎ 0155 63277974"
      description="Lokale Reinigungsfirma in Wesselburen mit schneller Anfahrt. Wir kümmern uns um Ihre Büros, Geschäfte und Wohnungen!"
      cityImage="https://images.unsplash.com/photo-1764725244330-75de3fbefbd2?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Wesselburen Zentrum",
        "Marktplatz",
        "Kohlmuseum",
        "Bahnhof Wesselburen"
      ]}
      surroundingCities={[
        "Hellschen-Heringsand-Unterschaar",
        "Schafstedt",
        "Süderdeich",
        "Delve",
        "Strübbel"
      ]}
      reviews={[
        {
          stars: 4,
          text: "Guter Service, faire Preise. Eine kleine Verbesserung wäre möglich, aber insgesamt sehr zufrieden.",
          author: "Petra W., Bäckerei Wesselburen"
        },
        {
          stars: 5,
          text: "Schnelle Reaktion und sehr flexible Termine. Perfekt für unser kleines Geschäft!",
          author: "Hans-Jürgen K., Einzelhandel"
        }
      ]}
    />
  );
};

export default WesselburenReinigung;
