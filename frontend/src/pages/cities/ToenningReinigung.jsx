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
      landmarks={[
        "Hafen Tönning",
        "Eider-Sperrwerk",
        "Marktplatz Tönning",
        "Packhaus",
        "Altstadt Tönning",
        "Am Markt"
      ]}
    />
  );
};

export default ToenningReinigung;
