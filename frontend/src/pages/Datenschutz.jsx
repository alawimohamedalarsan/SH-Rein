import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import SEO from '../components/SEO';

const DatenschutzPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
      <SEO 
        title="Datenschutzerklärung | SH-REIN Reinigungsdienste"
        description="Datenschutzerklärung von SH-REIN Reinigungsdienste - Informationen zum Datenschutz gemäß DSGVO"
        canonical="https://sh-rein.de/datenschutz"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900">
              Datenschutzerklärung
            </CardTitle>
            <p className="text-sm text-gray-600 mt-2">(Stand: 01.04.2025)</p>
          </CardHeader>
          <CardContent className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-4">1. Verantwortlicher</h2>
            <div className="mb-6">
              <p className="text-gray-700">Alawi Mohamed Alarsan</p>
              <p className="text-gray-700">SH-REIN | Weddingstedter Str. 46, 25746 Heide</p>
              <p className="text-gray-700">
                E-Mail: <a href="mailto:info@sh-rein.de" className="text-teal-600 hover:text-teal-700">info@sh-rein.de</a>
              </p>
              <p className="text-gray-700">
                Tel.: <a href="tel:+4915563277974" className="text-teal-600 hover:text-teal-700">0155 63277974</a>
              </p>
              <p className="text-gray-700 mt-2">
                <strong>USt-IdNr:</strong> DE453514173
              </p>
              <p className="text-gray-700">
                <strong>Steuernummer:</strong> 16/156/04763
              </p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Datenverarbeitung</h2>
            
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Server-Logfiles</h3>
            <p className="text-gray-700 mb-4">
              Beim Besuch unserer Website werden automatisch Informationen allgemeiner Natur erfasst. 
              Diese Informationen (Server-Logfiles) beinhalten etwa die Art des Webbrowsers, das verwendete 
              Betriebssystem, den Domainnamen Ihres Internet-Service-Providers, Ihre IP-Adresse und ähnliches.
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>IP-Adresse</li>
              <li>Browsertyp und -version</li>
              <li>Betriebssystem</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
            </ul>
            <p className="text-gray-700 mb-4">
              <strong>Speicherdauer:</strong> 7 Tage
            </p>
            <p className="text-gray-700 mb-6">
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der 
              Sicherheit und Funktionsfähigkeit unserer Website)
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Kontaktformular</h3>
            <p className="text-gray-700 mb-4">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem 
              Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung 
              der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
            </p>
            <p className="text-gray-700 mb-4">
              Verarbeitete Daten:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Name</li>
              <li>E-Mail-Adresse</li>
              <li>Telefonnummer (optional)</li>
              <li>Nachrichteninhalt</li>
            </ul>
            <p className="text-gray-700 mb-4">
              <strong>Speicherdauer:</strong> 6 Monate nach Bearbeitung Ihrer Anfrage
            </p>
            <p className="text-gray-700 mb-6">
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung bzw. vorvertragliche Maßnahmen)
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Cookies</h2>
            <p className="text-gray-700 mb-4">
              Unsere Website verwendet nur technisch notwendige Session-Cookies. Diese Cookies sind 
              erforderlich, um die Grundfunktionen der Website zu gewährleisten.
            </p>
            <p className="text-gray-700 mb-6">
              <strong>Rechtsgrundlage:</strong> § 25 Abs. 2 TTDSG (Telekommunikation-Telemedien-Datenschutz-Gesetz)
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Ihre Rechte</h2>
            <p className="text-gray-700 mb-4">
              Nach der Datenschutz-Grundverordnung (DSGVO) stehen Ihnen folgende Rechte zu:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Recht auf Auskunft (Art. 15 DSGVO):</strong> Sie haben das Recht, Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen.</li>
              <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie haben das Recht, unverzüglich die Berichtigung unrichtiger oder die Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</li>
              <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht, die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</li>
              <li><strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
              <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, Ihre Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten.</li>
              <li><strong>Recht auf Widerspruch (Art. 21 DSGVO):</strong> Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Sie betreffender personenbezogener Daten Widerspruch einzulegen.</li>
              <li><strong>Recht auf Beschwerde:</strong> Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist das Unabhängige Landeszentrum für Datenschutz Schleswig-Holstein (ULD).</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Datensicherheit</h2>
            <p className="text-gray-700 mb-6">
              Wir verwenden innerhalb des Website-Besuchs das verbreitete TLS 1.3-Verschlüsselungsverfahren 
              (HTTPS) nach aktuellem Sicherheitsstandard. Dies gewährleistet eine sichere Übertragung Ihrer Daten.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Weitergabe von Daten an Dritte</h2>
            <p className="text-gray-700 mb-6">
              Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im Folgenden aufgeführten 
              Zwecken findet nicht statt. Wir geben Ihre persönlichen Daten nur an Dritte weiter, wenn:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Sie Ihre nach Art. 6 Abs. 1 S. 1 lit. a DSGVO ausdrückliche Einwilligung dazu erteilt haben,</li>
              <li>die Weitergabe nach Art. 6 Abs. 1 S. 1 lit. f DSGVO zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist,</li>
              <li>die Weitergabe nach Art. 6 Abs. 1 S. 1 lit. c DSGVO zur Erfüllung einer rechtlichen Verpflichtung erforderlich ist.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Kontakt für Datenschutzanfragen</h2>
            <p className="text-gray-700 mb-6">
              Für Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte können Sie uns kontaktieren:
            </p>
            <div className="mb-6 p-4 bg-gray-100 rounded-lg">
              <p className="text-gray-700">
                <strong>E-Mail:</strong> <a href="mailto:info@sh-rein.de" className="text-teal-600 hover:text-teal-700">info@sh-rein.de</a>
              </p>
              <p className="text-gray-700">
                <strong>Postalisch:</strong> SH-REIN, Weddingstedter Str. 46, 25746 Heide
              </p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Änderung der Datenschutzerklärung</h2>
            <p className="text-gray-700 mb-6">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen 
              rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung 
              umzusetzen. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
            </p>

            <p className="text-sm text-gray-600 mt-8">
              Quelle: Erstellt in Anlehnung an die Vorgaben der DSGVO und des TTDSG
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DatenschutzPage;
