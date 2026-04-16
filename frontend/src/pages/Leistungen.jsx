import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Building2, Home, School, Leaf, Sparkles, CheckCircle2, Snowflake, Wrench, Paintbrush } from 'lucide-react';

const LeistungenPage = () => {
  const services = [
    {
      icon: Building2,
      title: "Hotelreinigung",
      description: "Wir bringen Glanz in jedes Hotelzimmer, damit Ihre Gäste sich wie Könige fühlen!",
      details: [
        "Zimmerreinigung nach jedem Gastwechsel",
        "Sanitärbereich-Desinfektion",
        "Textilpflege und Bettwäschewechsel",
        "Öffentliche Bereiche und Lobby",
        "Flexible Terminplanung",
        "24/7 Notfallservice verfügbar"
      ],
      image: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG9mZmljZXxlbnwwfHx8fDE3NzYzMDE1NjJ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: Home,
      title: "Ferienhäuser & Ferienwohnungen",
      description: "Ihr Zuhause, unser Reinigungsparadies – blitzblank und einladend!",
      details: [
        "Komplette Endreinigung",
        "Küche und Badezimmer-Tiefenreinigung",
        "Fensterreinigung innen und außen",
        "Bettwäsche- und Handtuchservice",
        "Prüfung auf Schäden und Vollständigkeit",
        "Schlüsselübergabe möglich"
      ],
      image: "https://images.unsplash.com/photo-1720772569819-b18d48a77ca9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBjbGVhbmluZyUyMHRlYW18ZW58MHx8fHwxNzc2MzAxNTU3fDA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: Building2,
      title: "Büroreinigung",
      description: "Wir machen Büros so sauber, dass selbst der Staub sich schämt!",
      details: [
        "Tägliche oder wöchentliche Reinigung",
        "Schreibtische und Arbeitsflächen",
        "Konferenzräume und Gemeinschaftsbereiche",
        "Küchen und Pausenräume",
        "Sanitäranlagen",
        "Müllentsorgung und Recycling"
      ],
      image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxjbGVhbiUyMG9mZmljZXxlbnwwfHx8fDE3NzYzMDE1NjJ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: School,
      title: "Schulen & Kindergärten",
      description: "Für strahlende Klassenzimmer und glückliche Kinder – Sauberkeit ist unser Motto!",
      details: [
        "Kindersichere Bio-Reinigungsmittel",
        "Klassenzimmer und Spielbereiche",
        "Sanitäranlagen-Desinfektion",
        "Turnhallen und Gemeinschaftsräume",
        "Hygienestandards nach Vorschrift",
        "Ferienreinigung und Grundreinigung"
      ],
      image: "https://images.pexels.com/photos/6195121/pexels-photo-6195121.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    },
    {
      icon: Snowflake,
      title: "Winterdienst",
      description: "Sicher durch die kalte Jahreszeit – professioneller Winterdienst für Ihre Immobilie!",
      details: [
        "Schneeräumung von Gehwegen und Parkplätzen",
        "Streudienst bei Glatteis",
        "24/7 Bereitschaftsdienst im Winter",
        "Dachenteisungen bei Bedarf",
        "Schnelle Reaktionszeiten",
        "Dokumentation für Verkehrssicherheit"
      ],
      image: "https://images.unsplash.com/photo-1612119025448-c925ea4f3b94?w=800"
    },
    {
      icon: Wrench,
      title: "Reparaturen & Instandhaltung",
      description: "Schnelle Hilfe bei kleinen und mittleren Reparaturen – zuverlässig und fachmännisch!",
      details: [
        "Elektrische Kleinreparaturen",
        "Sanitär-Instandsetzungen",
        "Türen und Schlösser reparieren",
        "Montagearbeiten aller Art",
        "Möbelaufbau und -reparatur",
        "Schnelle Problemlösungen"
      ],
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"
    },
    {
      icon: Paintbrush,
      title: "Malerarbeiten",
      description: "Professionelle Malerarbeiten für Innen und Außen – neue Farben für Ihre Räume!",
      details: [
        "Innen- und Außenanstriche",
        "Tapezierarbeiten",
        "Renovierungsanstriche",
        "Fassadenanstriche",
        "Farbberatung inklusive",
        "Saubere und ordentliche Ausführung"
      ],
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800"
    },
    {
      icon: Leaf,
      title: "Hausmeister & Gartenservice",
      description: "Gartenpflege und allgemeine Hausmeisterdienste – wir kümmern uns um alles!",
      details: [
        "Gartenpflege und Rasenmähen",
        "Heckenschnitt und Baumpflege",
        "Unkrautbekämpfung",
        "Allgemeine Hausmeisterdienste",
        "Regelmäßige Kontrollen",
        "Individuelle Servicepakete"
      ],
      image: "https://images.unsplash.com/photo-1650964336589-96b3f1719a7b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwxfHxlY28lMjBjbGVhbmluZyUyMHByb2R1Y3RzfGVufDB8fHx8MTc3NjMwMTU2NXww&ixlib=rb-4.1.0&q=85"
    }
  ];

  const specialServices = [
    {
      title: "Dampfreinigung",
      description: "Heißdampf-Reinigung für eine keimfreie Umgebung ohne Chemie",
      icon: Sparkles
    },
    {
      title: "Grundreinigung",
      description: "Intensive Tiefenreinigung für besondere Anlässe und Neuanfänge",
      icon: CheckCircle2
    },
    {
      title: "Bio-Reinigung",
      description: "100% ökologische Reinigungsmittel – schonend für Umwelt und Gesundheit",
      icon: Leaf
    },
    {
      title: "Baureinigung",
      description: "Professionelle Endreinigung nach Bau- oder Renovierungsarbeiten",
      icon: Building2
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Unsere Leistungen
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Von Hotels bis Privathaushalte – wir sorgen für perfekte Sauberkeit in ganz Schleswig-Holstein
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={index}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}
                >
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl group">
                      <img 
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
                    </div>
                  </div>
                  
                  <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-teal-100 rounded-xl">
                        <Icon className="h-8 w-8 text-teal-700" />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                    </div>
                    
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-3">
                      {service.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-teal-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Special Services */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Spezialisierte Reinigungsverfahren
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Modernste Techniken für höchste Sauberkeitsstandards
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {specialServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-teal-100 rounded-lg flex-shrink-0">
                        <Icon className="h-7 w-7 text-teal-700" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Warum SH-REIN?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "24/7 Verfügbarkeit – auch an Wochenenden/Feiertagen",
              "Ökologische Reinigungsmittel – schonend für Umwelt und Gesundheit",
              "Deutsche Qualitätsstandards – geschultes Personal",
              "Zufriedenheitsgarantie – oder wir reinigen kostenlos nach!",
              "Flexible Termine – perfekt auf Ihre Bedürfnisse abgestimmt",
              "Faire Preise – transparente Kostenvoranschläge",
              "Versichert und zertifiziert – für Ihre Sicherheit",
              "Persönlicher Ansprechpartner – direkter Kontakt"
            ].map((feature, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-medium text-sm">{feature}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Bereit für makellose Sauberkeit?
          </h2>
          <p className="text-xl mb-8">
            Kontaktieren Sie uns jetzt für ein kostenloses und unverbindliches Angebot!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <button className="px-10 py-4 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                Jetzt Anrufen
              </button>
            </a>
            <a href="/kontakt">
              <button className="px-10 py-4 bg-white text-blue-900 hover:bg-gray-100 font-semibold rounded-lg shadow-xl transition-all duration-300 hover:scale-105">
                Angebot Anfragen
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeistungenPage;
