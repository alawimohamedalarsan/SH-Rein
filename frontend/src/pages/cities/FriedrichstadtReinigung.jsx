import React from 'react';
import CityPage from '../CityPage';

const FriedrichstadtReinigung = () => {
  return (
    <CityPage 
      cityName="Friedrichstadt"
      cityNameDe="Friedrichstadt"
      seoTitle="Reinigungsfirma Friedrichstadt | Hotel & Büroreinigung"
      seoDescription="Reinigungsfirma in Friedrichstadt ✓ Denkmalschutz-Expertise ✓ Hotels ✓ Gastronomie ☎ 0155 63277974"
      description="Spezialisiert auf historische Gebäude in Friedrichstadt. Wir reinigen mit Sorgfalt und Respekt für die Architektur!"
      landmarks={[
        "Grachten Friedrichstadt",
        "Marktplatz",
        "Altstadt",
        "Treene",
        "Prinzenstraße"
      ]}
    />
  );
};

export default FriedrichstadtReinigung;
