import React from 'react';
import CityPage from '../CityPage';

const MeldorfReinigung = () => {
  return (
    <CityPage 
      cityName="Meldorf"
      cityNameDe="Meldorf"
      seoTitle="Reinigungsfirma Meldorf | Büro & Gebäudereinigung"
      seoDescription="Professionelle Reinigungsfirma in Meldorf ✓ Büroreinigung ✓ Schulen ✓ Hausmeisterservice ☎ 0155 63277974"
      description="Ihre Reinigungsfirma in Meldorf für Büros, Schulen und öffentliche Gebäude. Zuverlässig und gründlich!"
      cityImage="https://images.unsplash.com/photo-1764725244330-75de3fbefbd2?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Meldorf Dom",
        "Marktplatz Meldorf",
        "Altstadt Meldorf",
        "Südermarkt"
      ]}
      surroundingCities={[
        "Epenwöhrden",
        "Windbergen",
        "Wolmersdorf",
        "Nindorf",
        "Barlt"
      ]}
    />
  );
};

export default MeldorfReinigung;
