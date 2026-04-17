import React from 'react';
import CityPage from '../CityPage';

const BuesumReinigung = () => {
  return (
    <CityPage 
      cityName="Büsum"
      cityNameDe="Büsum"
      seoTitle="Reinigungsfirma Büsum | Hotel & Ferienwohnung Reinigung"
      seoDescription="Professionelle Reinigungsfirma in Büsum ✓ Hotelreinigung ✓ Ferienwohnungen ✓ 24/7 Service ✓ 30% Rabatt ☎ 0155 63277974"
      description="Spezialisiert auf Hotelreinigung und Ferienwohnungen in Büsum. Wir wissen, wie wichtig schnelle und gründliche Reinigung in der Tourismusbranche ist!"
      landmarks={[
        "Büsum Hafen",
        "Familienlagune Perlebucht",
        "Deich Büsum",
        "Strandpromenade",
        "Museumshafen",
        "Lighthouse Hotel",
        "Alte Familienstraße"
      ]}
    />
  );
};

export default BuesumReinigung;
