import React from 'react';
import CityPage from '../CityPage';

const MeldorfReinigung = () => {
  return (
    <CityPage 
      cityName="Meldorf"
      cityNameDe="Meldorf"
      seoTitle="Reinigungsfirma Meldorf | Büro & Schulreinigung - Gebäudereinigung"
      seoDescription="🏫 Reinigungsfirma Meldorf ✓ Büroreinigung ✓ Schulreinigung ✓ Gebäudereinigung ✓ Hausmeisterservice ✓ 30% Rabatt ☎ 0155 63277974"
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
      reviews={[
        {
          stars: 5,
          text: "Unsere Schule in Meldorf wird seit einem Jahr gereinigt. Immer zuverlässig, auch in den Ferien!",
          author: "Schulleitung Grundschule Meldorf"
        },
        {
          stars: 4,
          text: "Sehr professionell und die Qualität stimmt. Manchmal etwas schwer telefonisch zu erreichen.",
          author: "Gerhard M., Gemeindezentrum"
        }
      ]}
    />
  );
};

export default MeldorfReinigung;
