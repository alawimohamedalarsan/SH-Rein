import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png"
                alt="SH-REIN Logo"
                className="h-10 w-auto object-contain"
              />
              <div>
                <h3 className="text-lg font-bold">SH-REIN</h3>
                <p className="text-xs text-gray-400">Schleswig-Holstein Reinigung</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Professionelle Reinigungsdienste in Schleswig-Holstein und Hamburg. 
              Ihr Partner für makellose Sauberkeit.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Schnellzugriff</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/leistungen" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link to="/galerie" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Galerie
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link to="/impressum" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Impressum
                </Link>
              </li>
              <li>
                <Link to="/datenschutz" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Unsere Leistungen</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Hotels & Ferienhäuser</li>
              <li>Büroreinigung</li>
              <li>Schulen & Kindergärten</li>
              <li>Winterdienst</li>
              <li>Reparaturen & Instandhaltung</li>
              <li>Malerarbeiten</li>
              <li>Hausmeisterservice & Garten</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400">
                  Weddingstedter Str. 46<br />
                  25746 Heide
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <a href="tel:+4915563277974" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  +49 155 63277974
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <a href="mailto:info@sh-rein.de" className="text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200">
                  info@sh-rein.de
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-sm text-gray-400">
                  🌐 <a href="https://www.sh-rein.de" className="text-teal-400 hover:text-teal-300 transition-colors duration-200">
                    www.sh-rein.de
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} SH-REIN. Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-400">Folgen Sie uns:</p>
              <div className="flex gap-3">
                <a href="#" className="p-2 bg-gray-800 hover:bg-teal-600 rounded-full transition-colors duration-200">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-gray-800 hover:bg-teal-600 rounded-full transition-colors duration-200">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-gray-800 hover:bg-teal-600 rounded-full transition-colors duration-200">
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
