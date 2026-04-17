import React from 'react';
import CityPage from '../CityPage';

const BuesumReinigung = () => {
  return (
    <CityPage 
      cityName="Büsum"
      cityNameDe="Büsum"
      seoTitle="Reinigungsfirma Büsum | Hotel & Ferienwohnung Express-Reinigung"
      seoDescription="🏖️ Reinigungsfirma Büsum ✓ Hotelreinigung ✓ Ferienwohnungen ✓ Express-Service zwischen Gästen ✓ 24/7 ✓ 30% Rabatt ☎ 0155 63277974"
      description="Spezialisiert auf Hotelreinigung und Ferienwohnungen in Büsum. Wir wissen, wie wichtig schnelle und gründliche Reinigung in der Tourismusbranche ist!"
      cityImage="https://images.unsplash.com/photo-1656780595702-6cc444bdc932?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxCdWVzdW0lMjBHZXJtYW55JTIwYmVhY2glMjBoYXJib3J8ZW58MHx8fHwxNzc2NDM0ODIxfDA&ixlib=rb-4.1.0&q=85"
      landmarks={[
        "Büsum Hafen",
        "Familienlagune Perlebucht",
        "Deich Büsum",
        "Strandpromenade",
        "Museumshafen",
        "Leuchtturm"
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
      reviews={[
        {
          stars: 5,
          text: "Für unsere Ferienwohnungen in Büsum perfekt! Sehr schnell zwischen den Gästen, immer blitzsauber.",
          author: "Familie Petersen, Ferienvermietung"
        },
        {
          stars: 5,
          text: "Als Hotelbetreiber bin ich sehr zufrieden. Auch am Wochenende erreichbar – das ist Gold wert!",
          author: "Jan H., Strandhotel Büsum"
        }
      ]}
    />
  );
};

export default BuesumReinigung;
