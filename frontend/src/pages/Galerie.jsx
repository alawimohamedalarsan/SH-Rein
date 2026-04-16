import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, X } from 'lucide-react';

const GaleriePage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const beforeAfterProjects = [
    {
      id: 1,
      title: "Hotelzimmer Komplettreinigung",
      location: "Heide, Schleswig-Holstein",
      before: "https://images.pexels.com/photos/7703298/pexels-photo-7703298.jpeg",
      after: "https://images.unsplash.com/photo-1686178827149-6d55c72d81df",
      description: "Vollständige Zimmerreinigung mit Bettwäsche-Service und Staubsaugen"
    },
    {
      id: 2,
      title: "Boden & Teppichreinigung",
      location: "Büsum, Schleswig-Holstein",
      before: "https://images.pexels.com/photos/4046082/pexels-photo-4046082.jpeg",
      after: "https://images.unsplash.com/photo-1740657254989-42fe9c3b8cce",
      description: "Professionelle Bodenreinigung mit Spezialreinigern"
    },
    {
      id: 3,
      title: "Büro Grundreinigung",
      location: "Sankt Peter-Ording",
      before: "https://images.unsplash.com/photo-1566699270403-3f7e3f340664",
      after: "https://images.pexels.com/photos/6197116/pexels-photo-6197116.jpeg",
      description: "Komplette Büroreinigung mit Desinfektion durch unser Team"
    },
    {
      id: 4,
      title: "Fenster & Glasreinigung",
      location: "Tönning, Schleswig-Holstein",
      before: "https://images.unsplash.com/photo-1516775448597-64ce06b9754e",
      after: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
      description: "Streifenfreie Fenster- und Oberflächenreinigung"
    },
    {
      id: 5,
      title: "Teppichreinigung & Tiefenreinigung",
      location: "Wesselburen, Schleswig-Holstein",
      before: "https://images.pexels.com/photos/4046082/pexels-photo-4046082.jpeg",
      after: "https://images.unsplash.com/photo-1742483359033-13315b247c74",
      description: "Professionelle Teppichreinigung mit modernster Technik"
    },
    {
      id: 6,
      title: "Team-Grundreinigung",
      location: "Meldorf, Schleswig-Holstein",
      before: "https://images.unsplash.com/photo-1566699270403-3f7e3f340664",
      after: "https://images.pexels.com/photos/6195129/pexels-photo-6195129.jpeg",
      description: "Vollständige Reinigung durch unser professionelles Team"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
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
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Before Image */}
                  <div className="relative group cursor-pointer" onClick={() => setSelectedImage({ ...project, type: 'before' })}>
                    <div className="relative h-80 md:h-96 overflow-hidden">
                      <img 
                        src={project.before}
                        alt={`${project.title} - Vorher`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent"></div>
                    </div>
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                      VORHER
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full">
                        <p className="text-gray-900 font-semibold">Klicken zum Vergrößern</p>
                      </div>
                    </div>
                  </div>

                  {/* After Image */}
                  <div className="relative group cursor-pointer" onClick={() => setSelectedImage({ ...project, type: 'after' })}>
                    <div className="relative h-80 md:h-96 overflow-hidden">
                      <img 
                        src={project.after}
                        alt={`${project.title} - Nachher`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
                    </div>
                    <div className="absolute top-4 right-4 bg-teal-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                      NACHHER
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full">
                        <p className="text-gray-900 font-semibold">Klicken zum Vergrößern</p>
                      </div>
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
          <div className="max-w-5xl w-full">
            <img 
              src={selectedImage.type === 'before' ? selectedImage.before : selectedImage.after}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-md rounded-lg">
                <p className="text-white font-bold text-xl">
                  {selectedImage.title} - {selectedImage.type === 'before' ? 'VORHER' : 'NACHHER'}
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
