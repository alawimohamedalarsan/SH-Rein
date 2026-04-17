import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Sparkles, Home, Droplet, Wind, Calendar, CheckCircle2, Clock, Leaf, Search } from 'lucide-react';
import SEO from '../components/SEO';

const ReinigungstippsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const tips = [
    {
      icon: Droplet,
      title: "Fenster streifenfrei reinigen",
      category: "Fensterreinigung",
      readTime: "3 Min.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
      excerpt: "So werden Ihre Fenster kristallklar – ohne Streifen und Schlieren!",
      content: [
        "Verwenden Sie einen Fensterabzieher für professionelle Ergebnisse",
        "Reinigen Sie Fenster am besten bei bewölktem Wetter (direkte Sonne trocknet zu schnell)",
        "Mischen Sie warmes Wasser mit einem Schuss Spülmittel",
        "Alternativ: 1 Liter Wasser + 2 EL weißer Essig + 1 EL Spiritus",
        "Wischen Sie von oben nach unten in S-Form",
        "Trocknen Sie die Ränder mit einem fusselfreien Tuch nach",
        "Für hartnäckige Flecken: Glasreiniger mit Zeitungspapier"
      ],
      proTip: "Profi-Tipp: Reinigen Sie Ihre Fenster zweimal im Jahr gründlich (Frühjahr & Herbst) und zwischendurch nur bei Bedarf."
    },
    {
      icon: Home,
      title: "Holzböden richtig pflegen",
      category: "Bodenpflege",
      readTime: "4 Min.",
      image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800",
      excerpt: "Holzböden bleiben lange schön – mit der richtigen Pflege!",
      content: [
        "Saugen oder kehren Sie täglich, um Kratzer durch Sand und Schmutz zu vermeiden",
        "Wischen Sie nur nebelfeucht, nie nass (Wasser schadet Holz!)",
        "Verwenden Sie spezielle Holzboden-Reiniger (pH-neutral)",
        "Vermeiden Sie aggressive Reinigungsmittel und Dampfreiniger",
        "Entfernen Sie Flecken sofort mit leicht feuchtem Tuch",
        "Ölen oder versiegeln Sie den Boden alle 1-2 Jahre nach",
        "Legen Sie Fußmatten an Eingängen aus"
      ],
      proTip: "Profi-Tipp: Filzgleiter unter Möbeln schützen vor Kratzern. Vermeiden Sie direktes Sonnenlicht durch Vorhänge oder Jalousien."
    },
    {
      icon: Sparkles,
      title: "Bad & WC hygienisch sauber",
      category: "Badreinigung",
      readTime: "5 Min.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800",
      excerpt: "Tipps für ein blitzsauberes und hygienisches Badezimmer.",
      content: [
        "Reinigen Sie die Toilette mindestens 2x pro Woche mit WC-Reiniger",
        "Lassen Sie den Reiniger 10-15 Minuten einwirken",
        "Armaturen täglich mit Mikrofasertuch abwischen (verhindert Kalkflecken)",
        "Dusche/Badewanne nach jedem Gebrauch kurz abspülen",
        "Lüften Sie das Bad nach dem Duschen gut durch (verhindert Schimmel)",
        "Verwenden Sie Kalkreiniger bei hartem Wasser wöchentlich",
        "Fugen mit alter Zahnbürste und Backpulver-Paste reinigen"
      ],
      proTip: "Profi-Tipp: Essig-Essenz gegen Kalkablagerungen. 1:1 mit Wasser mischen, einsprühen, 30 Min. wirken lassen, abwischen."
    },
    {
      icon: Wind,
      title: "Teppiche & Polster auffrischen",
      category: "Textilpflege",
      readTime: "4 Min.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
      excerpt: "So werden Teppiche und Polstermöbel wieder wie neu!",
      content: [
        "Saugen Sie Teppiche mindestens 2x pro Woche (häufiger bei Haustieren)",
        "Behandeln Sie Flecken sofort: Von außen nach innen tupfen, nicht reiben",
        "Natron neutralisiert Gerüche: Über Nacht einwirken lassen, absaugen",
        "Dampfreinigung 1-2x pro Jahr für Tiefenreinigung",
        "Polstermöbel regelmäßig absaugen (auch unter Kissen)",
        "Bei Tierhaaren: Gummihandschuh anfeuchten und über Polster streichen",
        "Lüften Sie regelmäßig, um Feuchtigkeit zu vermeiden"
      ],
      proTip: "Profi-Tipp: Bei hartnäckigen Gerüchen: Textilerfrischer verwenden oder professionelle Teppichreinigung buchen."
    },
    {
      icon: Calendar,
      title: "Küche hygienisch halten",
      category: "Küchenreinigung",
      readTime: "4 Min.",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800",
      excerpt: "Eine saubere Küche ist das A und O für Gesundheit!",
      content: [
        "Wischen Sie Arbeitsflächen nach jeder Benutzung ab",
        "Reinigen Sie Schneidbretter gründlich (vor allem nach Fleisch/Fisch)",
        "Spülen Sie das Spülbecken täglich und desinfizieren Sie es wöchentlich",
        "Backofen: Reinigen Sie verschüttetes sofort, bevor es einbrennt",
        "Kühlschrank: Einmal monatlich ausräumen und durchwischen",
        "Dunstabzugshaube: Filter alle 3 Monate reinigen oder austauschen",
        "Mülleimer wöchentlich reinigen (mit Essigwasser)"
      ],
      proTip: "Profi-Tipp: Zitronenhälften in der Mikrowelle erhitzen (2 Min.) – Dampf löst Schmutz, danach einfach auswischen."
    },
    {
      icon: Leaf,
      title: "Ökologisch reinigen – ohne Chemie",
      category: "Umweltfreundlich",
      readTime: "5 Min.",
      image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800",
      excerpt: "Natürliche Hausmittel, die genauso gut wirken wie chemische Reiniger!",
      content: [
        "Essig: Universal-Kalklöser (Armaturen, Wasserkocher, Dusche)",
        "Natron/Backpulver: Geruchsneutralisierer und Scheuermittel",
        "Zitronensäure: Entkalker für Kaffeemaschine und Wasserkocher",
        "Kernseife: Fettlöser für Küche und Bad",
        "Mikrofasertücher: Reinigen oft nur mit Wasser",
        "Soda: Starker Fettlöser (Vorsicht bei Aluminium!)",
        "Ätherische Öle: Für angenehmen Duft (z.B. Lavendel, Zitrone)"
      ],
      proTip: "Profi-Tipp: Universal-Reiniger selbst machen: 500ml Wasser + 2 EL Essig + 1 TL Spülmittel + 10 Tropfen ätherisches Öl."
    },
    {
      icon: Clock,
      title: "Putzplan: Effizient & zeitsparend",
      category: "Organisation",
      readTime: "3 Min.",
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800",
      excerpt: "Mit System sauber – wie Sie Ihre Putzroutine optimieren!",
      content: [
        "TÄGLICH (10 Min.): Geschirr spülen, Arbeitsflächen abwischen, kurz durchsaugen",
        "WÖCHENTLICH (1-2 Std.): Staubsaugen, Böden wischen, Bad reinigen, Staub wischen",
        "MONATLICH (2-3 Std.): Fenster putzen, Kühlschrank reinigen, Backofen, Fugen",
        "SAISONAL (1x alle 3-6 Monate): Grundreinigung, Vorhänge waschen, Matratze wenden",
        "Arbeiten Sie von oben nach unten (Staub fällt nach unten)",
        "Nehmen Sie Musik oder Podcasts zur Motivation",
        "Teilen Sie Aufgaben im Haushalt auf"
      ],
      proTip: "Profi-Tipp: Die 2-Minuten-Regel: Alles, was unter 2 Minuten dauert, sofort erledigen (z.B. Fleck wegwischen)."
    }
  ];

  const filteredTips = tips.filter(tip => 
    tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tip.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tip.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [...new Set(tips.map(tip => tip.category))];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Reinigungstipps & Haushaltstricks | SH-REIN Expertenrat"
        description="✓ Professionelle Reinigungstipps für Ihr Zuhause ✓ Fenster putzen ✓ Holzboden pflegen ✓ Bad reinigen ✓ Ökologisch & effizient ✓ Vom Profi für Sie!"
        keywords="Reinigungstipps, Putztipps, Haushaltstricks, Fenster putzen, Holzboden pflegen, Bad reinigen, ökologisch reinigen, Putzplan"
        canonical="https://sh-rein.de/reinigungstipps"
      />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">
            <Sparkles className="h-5 w-5 text-teal-300" />
            <span className="text-sm font-medium">Expertenwissen aus der Praxis</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Reinigungstipps vom Profi
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Bewährte Haushaltstricks und professionelle Reinigungsmethoden – 
            damit Ihr Zuhause immer glänzt!
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tipps durchsuchen (z.B. 'Fenster', 'Holzboden', 'Bad')..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          
          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSearchTerm(category)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-teal-50 hover:border-teal-500 hover:text-teal-700 transition-colors duration-200"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredTips.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Keine Tipps gefunden. Versuchen Sie einen anderen Suchbegriff!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTips.map((tip, index) => {
                const Icon = tip.icon;
                return (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={tip.image}
                        alt={tip.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <span className="px-3 py-1 bg-teal-500 text-white text-xs font-semibold rounded-full">
                          {tip.category}
                        </span>
                        <span className="px-3 py-1 bg-white/90 text-gray-800 text-xs font-medium rounded-full flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {tip.readTime}
                        </span>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      {/* Icon & Title */}
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-teal-100 rounded-lg flex-shrink-0">
                          <Icon className="h-5 w-5 text-teal-700" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 leading-tight">{tip.title}</h3>
                      </div>

                      {/* Excerpt */}
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {tip.excerpt}
                      </p>

                      {/* Content */}
                      <div className="space-y-2 mb-4">
                        {tip.content.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-teal-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700">{item}</span>
                          </div>
                        ))}
                        {tip.content.length > 3 && (
                          <p className="text-sm text-gray-500 italic pl-6">
                            + {tip.content.length - 3} weitere Tipps
                          </p>
                        )}
                      </div>

                      {/* Pro Tip */}
                      <div className="mt-4 p-3 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg border-l-4 border-teal-500">
                        <p className="text-xs font-bold text-teal-800 mb-1">💡 {tip.proTip.split(':')[0]}:</p>
                        <p className="text-xs text-gray-700 leading-relaxed">
                          {tip.proTip.split(':').slice(1).join(':')}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-12 w-12 mx-auto mb-4 text-teal-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Keine Zeit für Putzen?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Überlassen Sie die Arbeit den Profis! Wir kümmern uns um Ihr Zuhause 
            oder Ihr Unternehmen – zuverlässig, gründlich und zu fairen Preisen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+4915563277974">
              <button className="px-10 py-4 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                Jetzt Anrufen: 0155 63277974
              </button>
            </a>
            <a href="/kontakt">
              <button className="px-10 py-4 bg-white text-blue-900 hover:bg-gray-100 font-semibold rounded-lg shadow-xl transition-all duration-300 hover:scale-105">
                Kostenloses Angebot
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Schema.org Article Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Professionelle Reinigungstipps für Zuhause",
          "author": {
            "@type": "Organization",
            "name": "SH-REIN Reinigungsdienste"
          },
          "publisher": {
            "@type": "Organization",
            "name": "SH-REIN",
            "logo": {
              "@type": "ImageObject",
              "url": "https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png"
            }
          },
          "datePublished": "2024-01-15",
          "dateModified": "2024-01-15",
          "description": "Expertentipps für effiziente und ökologische Haushaltsreinigung",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://sh-rein.de/reinigungstipps"
          }
        })}
      </script>
    </div>
  );
};

export default ReinigungstippsPage;
