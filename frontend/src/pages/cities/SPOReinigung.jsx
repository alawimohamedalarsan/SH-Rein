import React from 'react';
import CityPage from '../CityPage';

const SPOReinigung = () => {
  return (
    <CityPage 
      cityName="Sankt Peter-Ording"
      cityNameDe="Sankt Peter-Ording"
      seoTitle="SH-REIN Reinigungsdienst Sankt Peter-Ording | Reinigungsservice SPO"
      seoDescription="🌊 Reinigungsfirma SPO ✓ Hotels ✓ Ferienhäuser ✓ Express-Service ✓ Strandnähe ✓ 30% Rabatt ☎ 0155 63277974 - Heute buchen!"
      description="Perfekt für Hotels und Ferienwohnungen in Sankt Peter-Ording. Ihre Gäste erwarten Sauberkeit - wir liefern Perfektion!"
      cityImage="https://images.unsplash.com/photo-1690144423313-ea8550ecb863?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwyfHxTYW5rdCUyMFBldGVyJTIwT3JkaW5nJTIwYmVhY2glMjBHZXJtYW55fGVufDB8fHx8MTc3NjQzNDgyMXww&ixlib=rb-4.1.0&q=85"
      landmarks={[
        "SPO Strand",
        "Dünen-Therme",
        "Pfahlbauten",
        "Strandpromenade",
        "Dorf Sankt Peter",
        "Bad Sankt Peter",
        "Böhl"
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
      reviews={[
        {
          stars: 5,
          text: "Wir haben mehrere Ferienhäuser in SPO. SH-REIN ist einfach top – schnell, gründlich, freundlich!",
          author: "Martina S., Ferienhausverwaltung"
        },
        {
          stars: 4,
          text: "Gute Arbeit und die Mitarbeiter sind sehr nett. Preis-Leistung stimmt absolut.",
          author: "Klaus W., Pensionsbetreiber"
        }
      ]}
    />
  );
};

export default SPOReinigung;
