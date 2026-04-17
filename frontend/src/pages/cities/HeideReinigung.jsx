import React from 'react';
import CityPage from '../CityPage';

const HeideReinigung = () => {
  return (
    <CityPage 
      cityName="Heide"
      cityNameDe="Heide"
      seoTitle="Reinigungsfirma Heide | SH-REIN - Nr.1 Reinigungsservice"
      seoDescription="Professionelle Reinigungsfirma in Heide ✓ Hotels ✓ Büros ✓ Ferienhäuser ✓ Winterdienst ✓ 30% Rabatt ☎ 0155 63277974"
      description="Als lokale Reinigungsfirma in Heide kennen wir die Stadt und ihre Anforderungen. Von der Innenstadt bis zu den Wohngebieten - wir sind schnell vor Ort!"
      landmarks={[
        "Heide Zentrum",
        "Marktplatz Heide",
        "Heider Stadtpark",
        "Bahnhof Heide",
        "Gewerbegebiet Heide",
        "Süderstraße",
        "Brahmsstraße"
      ]}
    />
  );
};

export default HeideReinigung;
