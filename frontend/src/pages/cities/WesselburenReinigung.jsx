import React from 'react';
import CityPage from '../CityPage';

const WesselburenReinigung = () => {
  return (
    <CityPage 
      cityName="Wesselburen"
      cityNameDe="Wesselburen"
      seoTitle="Reinigungsfirma Wesselburen | Gebäudereinigung & Service"
      seoDescription="Reinigungsfirma in Wesselburen ✓ Büros ✓ Geschäfte ✓ Wohnungen ✓ Faire Preise ☎ 0155 63277974"
      description="Lokale Reinigungsfirma in Wesselburen mit schneller Anfahrt. Wir kümmern uns um Ihre Büros, Geschäfte und Wohnungen!"
      landmarks={[
        "Wesselburen Zentrum",
        "Marktplatz",
        "Kohlmuseum",
        "Bahnhof Wesselburen"
      ]}
    />
  );
};

export default WesselburenReinigung;
