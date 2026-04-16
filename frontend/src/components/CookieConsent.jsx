import React, { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      // Show banner after 1 second
      setTimeout(() => setShowBanner(true), 1000);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookieConsent', 'all');
    setShowBanner(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('cookieConsent', 'essential');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <Card className="max-w-4xl w-full bg-white shadow-2xl border-2 border-gray-200 pointer-events-auto">
        <div className="p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 p-2 bg-teal-100 rounded-lg">
              <Cookie className="h-6 w-6 text-teal-700" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                🍪 Cookies & Datenschutz
              </h3>
              
              <p className="text-gray-700 mb-4 leading-relaxed">
                Wir verwenden Cookies, um Ihnen die beste Erfahrung auf unserer Website zu bieten. 
                Einige sind technisch notwendig, andere helfen uns, die Website zu verbessern und 
                Ihnen relevante Inhalte anzuzeigen.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Was wir verwenden:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span><strong>Notwendige Cookies:</strong> Für grundlegende Funktionen (Session, Sicherheit)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span><strong>Analytische Cookies:</strong> Um zu verstehen, wie Sie unsere Website nutzen</span>
                  </li>
                </ul>
              </div>

              <p className="text-sm text-gray-600 mb-4">
                Weitere Informationen finden Sie in unserer{' '}
                <a href="/datenschutz" className="text-teal-600 hover:text-teal-700 font-semibold underline">
                  Datenschutzerklärung
                </a>
                .
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={acceptAll}
                  className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3"
                >
                  Alle akzeptieren
                </Button>
                <Button
                  onClick={acceptEssential}
                  variant="outline"
                  className="border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3"
                >
                  Nur notwendige
                </Button>
              </div>
            </div>

            <button
              onClick={acceptEssential}
              className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CookieConsent;
