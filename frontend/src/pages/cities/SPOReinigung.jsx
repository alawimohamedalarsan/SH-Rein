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
      cityImage="https://images.unsplash.com/photo-1690144423313-ea8550ecb863?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwyfHxTYW5rdCUyMFBldGVyJTIwT3JkaW5nJTIwYmVhY2glMjBHZXJtYW55fGVufDB8fHx8MTc3NjQzNDgyMXww&ixlib=rb-4.1.0&q=85"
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
      surroundingCities={[
        "Tating",
        "Garding",
        "Oldenswort",
        "Katharinenheerd",
        "Poppenbüll",
        "Westerhever",
        "Tümlauer Koog"
      ]}
    />
  );
};

export default SPOReinigung;
