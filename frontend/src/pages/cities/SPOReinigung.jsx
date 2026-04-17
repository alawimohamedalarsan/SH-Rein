import React from 'react';
import CityPage from '../CityPage';

const SPOReinigung = () => {
  return (
    <CityPage 
      cityName="Sankt Peter-Ording"
      cityNameDe="Sankt Peter-Ording"
      seoTitle="Reinigungsfirma Sankt Peter-Ording | Hotel & Ferienwohnung"
      seoDescription="Reinigungsfirma in Sankt Peter-Ording ✓ Hotels ✓ Ferienhäuser ✓ Strandnähe ✓ Express-Service ☎ 0155 63277974"
      description="Perfekt für Hotels und Ferienwohnungen in Sankt Peter-Ording. Ihre Gäste erwarten Sauberkeit - wir liefern Perfektion!"
      landmarks={[
        "SPO Strand",
        "Dünen-Therme",
        "Pfahlbauten",
        "Strandpromenade",
        "Dorf",
        "Bad",
        "Böhl",
        "Ordinger Straße"
      ]}
    />
  );
};

export default SPOReinigung;
