import React from 'react';
import CityPage from '../CityPage';

const ToenningReinigung = () => {
  return (
    <CityPage 
      cityName="Tönning"
      cityNameDe="Tönning"
      seoTitle="SH-REIN Reinigungsdienst Tönning | Reinigungsservice Tönning"
      seoDescription="🏛️ Reinigungsfirma Tönning ✓ Büroreinigung ✓ Gebäudereinigung ✓ Historische Gebäude ✓ Hausmeisterservice ☎ 0155 63277974 - Jetzt Angebot!"
      description="Ihr zuverlässiger Partner für Reinigung in Tönning. Von historischen Gebäuden bis zu modernen Büros - wir reinigen alles professionell!"
      cityImage="https://images.unsplash.com/photo-1542476537-de736dc63354?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Hafen Tönning",
        "Eider-Sperrwerk",
        "Marktplatz Tönning",
        "Packhaus",
        "Altstadt Tönning"
      ]}
      surroundingCities={[
        "Katingsiel",
        "Koldenbüttel",
        "Simonsberg",
        "Welt",
        "Kotzenbüll",
        "Oldenswort"
      ]}
      reviews={[
        {
          stars: 5,
          text: "Unser historisches Gebäude in Tönning wird mit viel Sorgfalt gereinigt. Sehr empfehlenswert!",
          author: "Dr. Andrea L., Arztpraxis Tönning"
        },
        {
          stars: 5,
          text: "Pünktlich, zuverlässig und sehr gründlich. Genau das, was man braucht!",
          author: "Michael B., Restaurant am Hafen"
        }
      ]}
    />
  );
};

export default ToenningReinigung;
