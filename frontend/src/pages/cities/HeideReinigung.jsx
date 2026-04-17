import React from 'react';
import CityPage from '../CityPage';

const HeideReinigung = () => {
  return (
    <CityPage 
      cityName="Heide"
      cityNameDe="Heide"
      seoTitle="Reinigungsfirma Heide | SH-REIN - Nr.1 Reinigungsservice"
      seoDescription="🏆 Reinigungsfirma Heide ✓ Hotels ✓ Büros ✓ Gebäudereinigung ✓ Winterdienst ✓ 30% Neukunden-Rabatt ✓ 24/7 ☎ 0155 63277974 - Heute anrufen!"
      description="Als lokale Reinigungsfirma in Heide kennen wir die Stadt und ihre Anforderungen. Von der Innenstadt bis zu den Wohngebieten - wir sind schnell vor Ort!"
      cityImage="https://images.unsplash.com/photo-1708012864133-56d0765538f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxIZWlkZSUyMEdlcm1hbnklMjBjaXR5JTIwc3RyZWV0fGVufDB8fHx8MTc3NjQzNDgyMXww&ixlib=rb-4.1.0&q=85"
      landmarks={[
        "Heide Zentrum",
        "Marktplatz Heide",
        "Heider Stadtpark",
        "Bahnhof Heide",
        "Gewerbegebiet Heide"
      ]}
      surroundingCities={[
        "Lunden",
        "Tellingstedt",
        "Weddingstedt",
        "Hennstedt",
        "Ostrohe",
        "Nordhastedt",
        "Stelle-Wittenwurth"
      ]}
      reviews={[
        {
          stars: 5,
          text: "Unser Büro in Heide wird seit 6 Monaten von SH-REIN gereinigt. Absolut zuverlässig und gründlich!",
          author: "Thomas M., Steuerberatung Heide"
        },
        {
          stars: 4,
          text: "Sehr flexibel und die Preise sind fair. Nur einmal gab es eine kleine Verzögerung, wurde aber sofort behoben.",
          author: "Sabine K., Einzelhandel Heide"
        }
      ]}
    />
  );
};

export default HeideReinigung;
