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
      cityImage="https://images.unsplash.com/photo-1764725244330-75de3fbefbd2?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Grachten Friedrichstadt",
        "Marktplatz",
        "Altstadt",
        "Treene",
        "Prinzenstraße"
      ]}
      surroundingCities={[
        "Schwabstedt",
        "Erfde",
        "Seeth",
        "Koldenbüttel",
        "Witzwort"
      ]}
    />
  );
};

export default FriedrichstadtReinigung;
