import React from 'react';
import CityPage from '../CityPage';

const FriedrichstadtReinigung = () => {
  return (
    <CityPage 
      cityName="Friedrichstadt"
      cityNameDe="Friedrichstadt"
      seoTitle="SH-REIN Reinigungsdienst Friedrichstadt | Reinigungsservice Friedrichstadt"
      seoDescription="🏛️ Reinigungsfirma Friedrichstadt ✓ Denkmalschutz-Expertise ✓ Hotels ✓ Gastronomie ✓ Historische Gebäude ☎ 0155 63277974"
      description="Spezialisiert auf historische Gebäude in Friedrichstadt. Wir reinigen mit Sorgfalt und Respekt für die Architektur!"
      cityImage="https://images.unsplash.com/photo-1764725244330-75de3fbefbd2?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Grachten Friedrichstadt",
        "Marktplatz",
        "Altstadt Friedrichstadt",
        "Treene"
      ]}
      surroundingCities={[
        "Schwabstedt",
        "Erfde",
        "Seeth",
        "Koldenbüttel",
        "Witzwort"
      ]}
      reviews={[
        {
          stars: 5,
          text: "Unser altes Fachwerkhaus wird mit viel Liebe gereinigt. Man merkt die Erfahrung mit historischen Gebäuden!",
          author: "Familie Carstens, Café Friedrichstadt"
        },
        {
          stars: 4,
          text: "Zuverlässig und sorgfältig. Für unser Restaurant genau richtig.",
          author: "Marco T., Restaurant an der Gracht"
        }
      ]}
    />
  );
};

export default FriedrichstadtReinigung;
