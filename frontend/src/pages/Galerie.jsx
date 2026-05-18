import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, X } from 'lucide-react';
import SEO from '../components/SEO';

const GaleriePage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const beforeAfterProjects = [
    {
      id: 1,
      title: "Schlafzimmer Grundreinigung",
      location: "Heide, Schleswig-Holstein",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-2.jpeg",
      description: "Vollständige Schlafzimmerreinigung - vom Chaos zur Ordnung"
    },
    {
      id: 2,
      title: "Wohnzimmer Organisation",
      location: "Büsum, Schleswig-Holstein",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-12.jpeg",
      description: "Professionelle Wohnzimmerreinigung mit kompletter Neuorganisation"
    },
    {
      id: 3,
      title: "Küchen-Tiefenreinigung",
      location: "Sankt Peter-Ording",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-16.jpeg",
      description: "Komplette Küchenreinigung - hygienisch und glänzend sauber"
    },
    {
      id: 4,
      title: "Arbeitsplatz-Reinigung",
      location: "Tönning, Schleswig-Holstein",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-3.jpeg",
      description: "Schreibtisch und Arbeitsbereich organisiert und gereinigt"
    },
    {
      id: 5,
      title: "Wohnraum Transformation",
      location: "Wesselburen, Schleswig-Holstein",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-5.jpeg",
      description: "Komplette Wohnraumreinigung mit beeindruckendem Ergebnis"
    },
    {
      id: 6,
      title: "Zimmer Komplettservice",
      location: "Meldorf, Schleswig-Holstein",
      beforeAfter: "https://static.demilked.com/wp-content/uploads/2022/10/before-after-pics-cleaning-1.jpeg",
      description: "Von extrem unordentlich zu perfekt sauber - wir schaffen das!"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
      <SEO 
        title="Galerie | SH-REIN Reinigungsdienste - Vorher/Nachher Bilder"
        description="Sehen Sie die Ergebnisse unserer professionellen Reinigungsarbeiten ✓ Vorher/Nachher Bilder ✓ Hotels ✓ Büros ✓ Wohnungen ✓ Schleswig-Holstein"
        keywords="Reinigung Galerie, Vorher Nachher, Reinigungsergebnisse, Hotelreinigung Bilder, Büroreinigung Beispiele"
        canonical="https://sh-rein.de/galerie"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-teal-100 text-teal-800 rounded-full">
            <span className="text-sm font-semibold">Unsere Arbeiten</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vorher & Nachher Galerie
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sehen Sie selbst die beeindruckenden Ergebnisse unserer professionellen Reinigungsarbeiten in ganz Schleswig-Holstein
          </p>
        </div>

        {/* Before/After Grid */}
        <div className="space-y-12">
          {beforeAfterProjects.map((project) => (
            <Card key={project.id} className="border-none shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
              <CardContent className="p-0">
                {/* Single Before/After Image */}
                <div className="relative group cursor-pointer" onClick={() => setSelectedImage(project)}>
                  <div className="relative h-96 md:h-[500px] overflow-hidden">
                    <img 
                      src={project.beforeAfter}
                      alt={`${project.title} - Vorher/Nachher`}
                      className="w-full h-full object-contain bg-gray-100 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-teal-500 text-white px-6 py-3 rounded-lg font-bold shadow-lg">
                    VORHER ➜ NACHHER
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                    <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full">
                      <p className="text-gray-900 font-semibold">Klicken zum Vergrößern</p>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 md:p-8 bg-white">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-gray-600 mb-2">{project.description}</p>
                      <p className="text-sm text-teal-600 font-semibold">📍 {project.location}</p>
                    </div>
                    <div className="flex items-center gap-2 text-teal-600">
                      <ArrowRight className="h-8 w-8" />
                      <span className="text-sm font-semibold">100% Zufriedenheit</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 rounded-2xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Möchten Sie ähnliche Ergebnisse?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Kontaktieren Sie uns jetzt für eine kostenlose Beratung und ein unverbindliches Angebot!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <button className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg shadow-xl transition-all duration-300 hover:scale-105">
                Jetzt Anrufen: +49 155 63277974
              </button>
            </a>
            <a href="/kontakt">
              <button className="px-8 py-4 bg-white text-blue-900 hover:bg-gray-100 font-semibold rounded-lg shadow-xl transition-all duration-300 hover:scale-105">
                Angebot Anfragen
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8 text-white" />
          </button>
          <div className="max-w-6xl w-full">
            <img 
              src={selectedImage.beforeAfter}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-md rounded-lg">
                <p className="text-white font-bold text-xl">
                  {selectedImage.title} - VORHER/NACHHER
                </p>
                <p className="text-white/80 mt-1">{selectedImage.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GaleriePage;
