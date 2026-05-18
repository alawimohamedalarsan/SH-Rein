import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import SEO from '../components/SEO';

const KontaktPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Vielen Dank für Ihre Nachricht! Wir werden uns so schnell wie möglich bei Ihnen melden. ✅');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        toast.error('Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Verbindungsfehler. Bitte versuchen Sie es später erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
      <SEO 
        title="Kontakt | SH-REIN Reinigungsdienste - Jetzt Angebot anfordern"
        description="Kontaktieren Sie uns für professionelle Reinigung ✓ 24/7 Erreichbar ✓ Kostenloser Kostenvoranschlag ✓ info@sh-rein.de ✓ ☎ 0155 63277974"
        keywords="Kontakt Reinigungsfirma, Angebot Reinigung, Reinigung anfragen, Heide Kontakt"
        canonical="https://sh-rein.de/kontakt"
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kontaktieren Sie uns
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Wir freuen uns auf Ihre Anfrage und erstellen Ihnen gerne ein unverbindliches Angebot
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 bg-teal-100 rounded-full mb-4">
                <Phone className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Telefon</h3>
              <a href="tel:+4915563277974" className="text-teal-600 hover:text-teal-700 font-medium text-lg">
                +49 155 63277974
              </a>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 bg-teal-100 rounded-full mb-4">
                <Mail className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">E-Mail</h3>
              <a href="mailto:info@sh-rein.de" className="text-teal-600 hover:text-teal-700 font-medium text-lg">
                info@sh-rein.de
              </a>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 bg-teal-100 rounded-full mb-4">
                <MapPin className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Adresse</h3>
              <p className="text-gray-600">Weddingstedter Str. 46<br />25746 Heide</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Senden Sie uns eine Nachricht</CardTitle>
              <CardDescription>
                Füllen Sie das Formular aus und wir melden uns innerhalb von 24 Stunden bei Ihnen
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ihr vollständiger Name"
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ihre.email@beispiel.de"
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+49 ..."
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Betreff *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Worum geht es?"
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Nachricht *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Beschreiben Sie Ihre Anfrage... (Bitte nennen Sie auch Ihr Budget oder was Sie vorher bezahlt haben)"
                    rows={6}
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    💡 Tipp: Teilen Sie uns mit, welchen Preis Sie gewohnt sind oder was für Sie fair wäre – wir passen uns Ihrem Budget an!
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isSubmitting ? (
                    'Wird gesendet...'
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Nachricht Senden
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border-none shadow-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Flexible Preisgestaltung</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-4">
                  <p className="font-semibold text-lg mb-2">💰 Sie bestimmen den Preis!</p>
                  <p className="text-sm">
                    Nennen Sie uns einfach Ihr Budget oder was Sie bei Ihrer vorherigen Firma bezahlt haben. 
                    Wir bieten Ihnen die gleiche oder bessere Qualität zu Ihrem Preis!
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <p>Unverbindliche Beratung zu Ihren Reinigungsbedürfnissen</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <p>Kostenlose Besichtigung vor Ort möglich</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <p>Individuelles Angebot innerhalb von 24 Stunden</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <p>30% Rabatt für Neukunden auf erste Reinigung</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>Standort</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-80 rounded-b-lg overflow-hidden">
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
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KontaktPage;
