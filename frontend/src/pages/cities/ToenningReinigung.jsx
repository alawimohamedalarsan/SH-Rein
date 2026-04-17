import React from 'react';
import CityPage from '../CityPage';

const ToenningReinigung = () => {
  return (
    <CityPage 
      cityName="Tönning"
      cityNameDe="Tönning"
      seoTitle="Reinigungsfirma Tönning | Professioneller Reinigungsservice"
      seoDescription="Reinigungsfirma in Tönning ✓ Büroreinigung ✓ Hotels ✓ Hausmeisterservice ✓ Schnell & Zuverlässig ☎ 0155 63277974"
      description="Ihr zuverlässiger Partner für Reinigung in Tönning. Von historischen Gebäuden bis zu modernen Büros - wir reinigen alles professionell!"
      cityImage="https://images.unsplash.com/photo-1542476537-de736dc63354?crop=entropy&cs=srgb&fm=jpg&q=85"
      landmarks={[
        "Hafen Tönning",
        "Eider-Sperrwerk",
        "Marktplatz Tönning",
        "Packhaus",
        "Altstadt Tönning",
        "Am Markt"
      ]}
      surroundingCities={[
        "Katingsiel",
        "Koldenbüttel",
        "Simonsberg",
        "Welt",
        "Kotzenbüll",
        "Oldenswort"
      ]}
    />
  );
};

export default ToenningReinigung;
