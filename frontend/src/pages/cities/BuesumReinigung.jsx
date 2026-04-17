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
      cityImage="https://images.unsplash.com/photo-1656780595702-6cc444bdc932?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxCdWVzdW0lMjBHZXJtYW55JTIwYmVhY2glMjBoYXJib3J8ZW58MHx8fHwxNzc2NDM0ODIxfDA&ixlib=rb-4.1.0&q=85"
      landmarks={[
        "Büsum Hafen",
        "Familienlagune Perlebucht",
        "Deich Büsum",
        "Strandpromenade",
        "Museumshafen",
        "Lighthouse Hotel",
        "Alte Familienstraße"
      ]}
      surroundingCities={[
        "Westerdeichstrich",
        "Oesterdeichstrich",
        "Hedwigenkoog",
        "Warwerort",
        "Schülp bei Büsum",
        "Norddeich",
        "Süderdeich"
      ]}
    />
  );
};

export default BuesumReinigung;
