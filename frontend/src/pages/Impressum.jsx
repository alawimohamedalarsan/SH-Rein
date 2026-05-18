import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import SEO from '../components/SEO';

const ImpressumPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
      <SEO 
        title="Impressum | SH-REIN Reinigungsdienste"
        description="Impressum und rechtliche Angaben von SH-REIN Reinigungsdienste, Heide, Schleswig-Holstein"
        canonical="https://sh-rein.de/impressum"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900">
              Impressum
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-4">Angaben gemäß § 5 TMG</h2>
            
            <div className="mb-6">
              <p className="font-semibold text-gray-900">SH-REIN</p>
              <p className="text-gray-700">Alawi Mohamed Alarsan</p>
              <p className="text-gray-700">Weddingstedter Str. 46</p>
              <p className="text-gray-700">25746 Heide</p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Kontakt</h2>
            <div className="mb-6">
              <p className="text-gray-700">
                <strong>Telefon:</strong> <a href="tel:+4915563277974" className="text-teal-600 hover:text-teal-700">+49 155 63277974</a>
              </p>
              <p className="text-gray-700">
                <strong>E-Mail:</strong> <a href="mailto:info@sh-rein.de" className="text-teal-600 hover:text-teal-700">info@sh-rein.de</a>
              </p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Umsatzsteuer-ID</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-2">
                <strong>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</strong><br />
                <span className="font-medium">DE453514173</span>
              </p>
              <p className="text-gray-700">
                <strong>Steuernummer:</strong><br />
                <span className="font-medium">16/156/04763</span>
              </p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Bankverbindung</h2>
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700 mb-2">
                <strong>Bank:</strong> Sparkasse Mittelholstein
              </p>
              <p className="text-gray-700 mb-2">
                <strong>IBAN:</strong> <span className="font-mono">DE85 2145 0000 0105 7096 20</span>
              </p>
              <p className="text-gray-700">
                <strong>BIC:</strong> <span className="font-mono">NOLADE21RDB</span>
              </p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p className="text-gray-700 mb-6">
              Berufsbezeichnung: Reinigungsdienstleister<br />
              Zuständige Kammer: Handwerkskammer Lübeck<br />
              Verliehen in: Deutschland
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">EU-Streitschlichtung</h2>
            <p className="text-gray-700 mb-6">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
              <a 
                href="https://ec.europa.eu/consumers/odr/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-teal-600 hover:text-teal-700 underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              <br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Verbraucherstreitbeilegung/Universalschlichtungsstelle
            </h2>
            <p className="text-gray-700 mb-6">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Haftung für Inhalte</h2>
            <p className="text-gray-700 mb-4">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach 
              den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter 
              jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen 
              oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
            <p className="text-gray-700 mb-6">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen 
              Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt 
              der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden 
              Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Haftung für Links</h2>
            <p className="text-gray-700 mb-6">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss 
              haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte 
              der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. 
              Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. 
              Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Urheberrecht</h2>
            <p className="text-gray-700 mb-6">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem 
              deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung 
              außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors 
              bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen 
              Gebrauch gestattet.
            </p>

            <p className="text-sm text-gray-600 mt-8">
              Quelle: <a href="https://www.e-recht24.de" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:text-teal-700">e-recht24.de</a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ImpressumPage;
