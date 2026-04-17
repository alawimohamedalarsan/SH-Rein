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
      landmarks={[
        "Meldorf Dom",
        "Marktplatz Meldorf",
        "Altstadt Meldorf",
        "Südermarkt"
      ]}
    />
  );
};

export default MeldorfReinigung;
