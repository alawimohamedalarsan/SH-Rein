import React from 'react';
import CityPage from '../CityPage';

const SchleswigHolsteinReinigung = () => {
  return (
    <CityPage 
      cityName="Schleswig-Holstein"
      cityNameDe="Schleswig-Holstein"
      seoTitle="Reinigungsfirma Schleswig-Holstein | SH-REIN - Ihr Partner im Norden"
      seoDescription="Professionelle Reinigungsfirma in ganz Schleswig-Holstein ✓ Hotels ✓ Büros ✓ Ferienhäuser ✓ Winterdienst ✓ Landesweiter Service ☎ 0155 63277974"
      description="Ihre Reinigungsfirma für ganz Schleswig-Holstein! Von der Nordseeküste bis zur Ostsee - wir sind überall für Sie da. Professionell, schnell und zuverlässig!"
      cityImage="https://images.unsplash.com/photo-1622656283622-ee08adcb8bc9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwzfHxTY2hsZXN3aWclMjBIb2xzdGVpbiUyMEdlcm1hbnklMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc2NDM0ODIxfDA&ixlib=rb-4.1.0&q=85"
      landmarks={[
        "Nordseeküste",
        "Ostseeküste",
        "Nord-Ostsee-Kanal",
        "Nationalpark Wattenmeer",
        "Holsteinische Schweiz",
        "Dithmarschen",
        "Nordfriesland"
      ]}
      surroundingCities={[
        "Heide",
        "Büsum",
        "Tönning",
        "Sankt Peter-Ording",
        "Wesselburen",
        "Meldorf",
        "Friedrichstadt",
        "Husum",
        "Flensburg",
        "Kiel",
        "Lübeck",
        "Neumünster",
        "Rendsburg",
        "Eckernförde",
        "Schleswig",
        "Niebüll"
      ]}
    />
  );
};

export default SchleswigHolsteinReinigung;
