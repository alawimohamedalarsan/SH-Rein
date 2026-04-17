import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Sparkles, Home, Building2, School, Leaf, Snowflake, Wrench, Paintbrush } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const HomePage = () => {
  const services = [
    {
      icon: Building2,
      title: "Hotels",
      description: "Wir bringen Glanz in jedes Hotelzimmer, damit Ihre Gäste sich wie Könige fühlen!",
      image: "https://r.mobirisesite.com/1439821/assets/images/shop1-h_ml2zsjr6.jpg"
    },
    {
      icon: Home,
      title: "Ferienhäuser & Ferienwohnungen",
      description: "Ihr Zuhause, unser Reinigungsparadies – blitzblank und einladend!",
      image: "https://r.mobirisesite.com/1439821/assets/images/shop2-h_m9yzwjoz.jpg"
    },
    {
      icon: Building2,
      title: "Büro",
      description: "Wir machen Büros so sauber, dass selbst der Staub sich schämt!",
      image: "https://r.mobirisesite.com/1439821/assets/images/background1-h_ml4a47tz.jpg"
    },
    {
      icon: School,
      title: "Schulen & Kindergärten",
      description: "Für strahlende Klassenzimmer und glückliche Kinder – Sauberkeit ist unser Motto!",
      image: "https://r.mobirisesite.com/1439821/assets/images/shop4-h_m9yzxcmf.jpg"
    },
    {
      icon: Snowflake,
      title: "Winterdienst",
      description: "Schneeräumung, Streudienst und Winterbetreuung – damit Sie sicher durch den Winter kommen!",
      image: "https://images.unsplash.com/photo-1771547733567-db0d92768db6?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
    },
    {
      icon: Wrench,
      title: "Reparaturen & Instandhaltung",
      description: "Kleine und mittlere Reparaturarbeiten – schnell, zuverlässig und fachmännisch!",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"
    },
    {
      icon: Paintbrush,
      title: "Malerarbeiten",
      description: "Professionelle Malerarbeiten für Innen und Außen – frische Farben für Ihre Räume!",
      image: "https://images.unsplash.com/photo-1688372198189-de6a51777a81?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
    },
    {
      icon: Leaf,
      title: "Hausmeister & Garten",
      description: "Gartenpflege, Rasenmähen und allgemeine Hausmeisterdienste nach Bedarf.",
      image: "https://r.mobirisesite.com/1439821/assets/images/g82465e52a460267f5d0ecfb042a7-h_m9yzy9dh.jpg"
    }
  ];

  const features = [
    "24/7 Verfügbarkeit – auch an Wochenenden/Feiertagen",
    "Ökologische Reinigungsmittel – schonend für Umwelt und Gesundheit",
    "Deutsche Qualitätsstandards – geschultes Personal",
    "Zufriedenheitsgarantie – oder wir reinigen kostenlos nach!",
    "Heißdampf-Reinigung für eine keimfreie Umgebung",
    "Flexible Termine – perfekt auf Gastwechsel abgestimmt"
  ];

  const areas = [
    "Heide", "Büsum", "Tönning", "Sankt Peter-Ording", 
    "Wesselburen", "Meldorf", "Friedrichstadt"
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="SH-REIN - Professionelle Reinigungsdienste in Schleswig-Holstein | Heide, Büsum, Tönning"
        description="SH-REIN: Ihr zuverlässiger Reinigungsdienst in Heide, Büsum, Tönning & ganz Schleswig-Holstein. ✓ Hotels ✓ Büros ✓ Winterdienst ✓ Flexible Preise ✓ 24/7 Service. Jetzt anrufen: 0155 63277974"
        keywords="Reinigungsdienst Heide, Reinigungsfirma Schleswig-Holstein, Hotelreinigung Büsum, Büroreinigung Tönning, Winterdienst Sankt Peter-Ording, Hausmeisterservice Wesselburen, Gebäudereinigung Meldorf"
        canonical="https://sh-rein.de"
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/6196677/pexels-photo-6196677.jpeg" 
            alt="Professional Cleaning Team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/85 to-teal-700/80"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <p className="text-sm font-medium">Professionelle Reinigungsdienste in Schleswig-Holstein</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-6xl md:text-8xl">SH-REIN</span>
            <span className="block text-3xl md:text-4xl mt-4 text-teal-300">Die Nr. 1 Reinigungsfirma in Schleswig-Holstein</span>
          </h1>
          
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Professionelle Reinigung für Hotels, Ferienhäuser, Büros und mehr<br/>
            <strong className="text-2xl">30% Rabatt für Neukunden</strong> – Testen Sie uns KOSTENLOS!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:+4915563277974">
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <Phone className="mr-2 h-5 w-5" />
                Jetzt Anrufen
              </Button>
            </a>
            <a href="https://wa.me/4915563277974" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-6 text-lg font-semibold rounded-lg shadow-xl transition-all duration-300 hover:scale-105">
                WhatsApp Kontakt
              </Button>
            </a>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-300" />
              <span>Kostenlose Erstberatung</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-300" />
              <span>30% Rabatt für Neukunden</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-300" />
              <span>Ökologische Produkte</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Standorte Section - WICHTIG FÜR SEO */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Wir sind für Sie da in ganz Schleswig-Holstein
            </h2>
            <p className="text-lg text-gray-600">
              Professionelle Reinigungsdienstleistungen in Ihrer Nähe
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { name: "Heide", icon: "🏙️", link: "/reinigung-heide" },
              { name: "Büsum", icon: "🌊", link: "/reinigung-buesum" },
              { name: "Tönning", icon: "⚓", link: "/reinigung-toenning" },
              { name: "Sankt Peter-Ording", icon: "🏖️", link: "/reinigung-sankt-peter-ording" },
              { name: "Wesselburen", icon: "🏘️", link: "/reinigung-wesselburen" },
              { name: "Meldorf", icon: "🏛️", link: "/reinigung-meldorf" },
              { name: "Friedrichstadt", icon: "🎭", link: "/reinigung-friedrichstadt" }
            ].map((city, index) => (
              <Link key={index} to={city.link} className="text-center p-4 bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-3xl mb-2">{city.icon}</div>
                <p className="font-semibold text-gray-900 text-sm">{city.name}</p>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-700 font-medium">
              <MapPin className="inline h-5 w-5 text-teal-600 mr-2" />
              Schnelle Anfahrt in unter 30 Minuten in ganz Dithmarschen
            </p>
          </div>
        </div>
      </section>

      {/* Warum SH-REIN Section */}
      <section className="py-16 bg-gradient-to-br from-teal-600 to-blue-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Warum SH-REIN wählen?
            </h2>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto">
              Über 500 zufriedene Kunden in Schleswig-Holstein vertrauen uns bereits
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "💰",
                title: "Keine versteckten Kosten",
                desc: "Transparente Preise. Was wir anbieten, kostet genau das – kein Cent mehr. Garantiert!"
              },
              {
                icon: "⚡",
                title: "Heute anrufen, morgen sauber",
                desc: "Express-Service verfügbar. Wir sind oft schon am nächsten Tag bei Ihnen – auch am Wochenende."
              },
              {
                icon: "🌿",
                title: "Ihre Gesundheit ist wichtig",
                desc: "100% ökologische Reinigungsmittel. Sicher für Kinder, Haustiere und Allergiker."
              },
              {
                icon: "✅",
                title: "Nicht zufrieden? Geld zurück!",
                desc: "Wenn Sie nicht 100% zufrieden sind, kommen wir kostenlos zurück oder Sie zahlen nichts."
              },
              {
                icon: "🎯",
                title: "Flexibel nach Ihren Wünschen",
                desc: "Nachts? Sonntags? Feiertags? Kein Problem – wir arbeiten, wann SIE es brauchen."
              },
              {
                icon: "🏆",
                title: "500+ zufriedene Kunden",
                desc: "Täglich vertrauen Hotels, Schulen und Büros in SH auf unsere Arbeit. Werden Sie der Nächste!"
              }
            ].map((reason, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="text-4xl mb-3">{reason.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/kontakt">
              <Button size="lg" className="bg-white text-teal-700 hover:bg-gray-100 px-10 py-6 text-lg font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110">
                <Phone className="mr-2 h-6 w-6" />
                Kostenloses Angebot anfordern
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sind Sie mit Ihrem aktuellen Reinigungsdienstleister unzufrieden?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Probieren Sie uns aus und überzeugen Sie sich selbst! Testen Sie uns <strong>kostenlos und unverbindlich</strong> – denn Qualität sollte man erst erleben, bevor man sich entscheidet.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardContent className="p-6 flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-medium">{feature}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-teal-100 text-teal-800 rounded-full">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">Unsere Spezialisierungen</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Professionelle Reinigungslösungen
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Von Hotels bis Privathaushalte – wir sorgen für perfekte Sauberkeit
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-teal-500 rounded-lg">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Wir sind in ganz Schleswig-Holstein für Sie da
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Vertrauen Sie auf unsere Expertise in Ihrer Region
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area, index) => (
              <span key={index} className="px-5 py-3 bg-white text-teal-700 font-semibold rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 border border-teal-200">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 via-blue-600 to-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <Sparkles className="h-12 w-12 text-yellow-300 mx-auto mb-2" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sie bestimmen den Preis!
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto">
              Bei SH-REIN arbeiten wir nach <strong>Ihrem Budget</strong>. Sagen Sie uns einfach, was Sie gewohnt sind zu zahlen oder welcher Preis für Sie fair ist – wir machen es möglich!
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-10 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 text-center">Wie funktioniert es?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-blue-900">1</span>
                </div>
                <h4 className="font-semibold text-lg mb-2">Kontaktieren Sie uns</h4>
                <p className="text-sm opacity-90">Erzählen Sie uns von Ihrem Reinigungsbedarf</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-blue-900">2</span>
                </div>
                <h4 className="font-semibold text-lg mb-2">Nennen Sie Ihren Preis</h4>
                <p className="text-sm opacity-90">Was haben Sie vorher bezahlt? Was ist Ihr Budget?</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-blue-900">3</span>
                </div>
                <h4 className="font-semibold text-lg mb-2">Wir passen uns an</h4>
                <p className="text-sm opacity-90">Faire Preise, gleiche Qualität!</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-400 text-blue-900 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-2xl">💡</span>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">Unser Versprechen:</h4>
                <p className="leading-relaxed">
                  <strong>"Bestimmen Sie den Preis, der zu Ihrer Arbeit passt, oder nennen Sie uns, was Sie bei Ihrer vorherigen Firma bezahlt haben – wir bieten Ihnen die gleiche oder bessere Qualität zu Ihrem Preis!"</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ihr perfektes Zuhause beginnt mit einem Anruf!
          </h2>
          <p className="text-xl mb-4 leading-relaxed">
            Sie verdienen mehr als nur ein sauberes Zuhause – Sie verdienen Zeit, Komfort und absolute Zufriedenheit!
          </p>
          <p className="text-lg mb-8 opacity-90">
            Bei SH-REIN verstehen wir, dass Sauberkeit nicht nur Ordnung bedeutet, sondern <strong>Wohlbefinden, Stolz und ein stressfreies Leben</strong>.
          </p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-10 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 text-teal-300">Besonderes Angebot für Neukunden:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-teal-300 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg">30% Rabatt</p>
                  <p className="text-sm opacity-90">auf Ihre erste Reinigung</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-teal-300 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg">Kostenloser Test</p>
                  <p className="text-sm opacity-90">in einem Raum Ihrer Wahl</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-6 text-lg font-semibold rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                <Phone className="mr-2 h-6 w-6" />
                +49 155 63277974
              </Button>
            </a>
            <Link to="/kontakt">
              <Button size="lg" variant="outline" className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg font-semibold rounded-lg shadow-2xl transition-all duration-300 hover:scale-105">
                Angebot Anfragen
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Kontaktinformationen</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <MapPin className="h-6 w-6 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                    <p className="text-gray-600">Weddingstedter Str. 46</p>
                    <p className="text-gray-600">25746 Heide</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <Phone className="h-6 w-6 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Telefon</h3>
                    <a href="tel:+4915563277974" className="text-teal-600 hover:text-teal-700 font-medium">
                      +49 155 63277974
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <Mail className="h-6 w-6 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">E-Mail</h3>
                    <a href="mailto:info@sh-rein.de" className="text-teal-600 hover:text-teal-700 font-medium">
                      info@sh-rein.de
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <Clock className="h-6 w-6 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Verfügbarkeit</h3>
                    <p className="text-gray-600">24/7 auch an Wochenenden & Feiertagen</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-96">
              <iframe
                title="SH-REIN Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2360.8!2d9.0947!3d54.1953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTTCsDExJzQzLjEiTiA5wrAwNScxNy4wIkU!5e0!3m2!1sde!2sde!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
