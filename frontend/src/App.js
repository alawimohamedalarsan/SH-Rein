import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { HelmetProvider } from 'react-helmet-async';
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import HomePage from "./pages/Home";
import KontaktPage from "./pages/Kontakt";
import ImpressumPage from "./pages/Impressum";
import DatenschutzPage from "./pages/Datenschutz";
import LeistungenPage from "./pages/Leistungen";
import ReinigungstippsPage from "./pages/Reinigungstipps";
import GaleriePage from "./pages/Galerie";
import HeideReinigung from "./pages/cities/HeideReinigung";
import BuesumReinigung from "./pages/cities/BuesumReinigung";
import ToenningReinigung from "./pages/cities/ToenningReinigung";
import SPOReinigung from "./pages/cities/SPOReinigung";
import WesselburenReinigung from "./pages/cities/WesselburenReinigung";
import MeldorfReinigung from "./pages/cities/MeldorfReinigung";
import FriedrichstadtReinigung from "./pages/cities/FriedrichstadtReinigung";

import SchleswigHolsteinReinigung from "./pages/cities/SchleswigHolsteinReinigung";

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Header />
          <div className="pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/leistungen" element={<LeistungenPage />} />
              <Route path="/reinigungstipps" element={<ReinigungstippsPage />} />
              <Route path="/galerie" element={<GaleriePage />} />
              <Route path="/kontakt" element={<KontaktPage />} />
              <Route path="/impressum" element={<ImpressumPage />} />
              <Route path="/datenschutz" element={<DatenschutzPage />} />
              {/* City Pages */}
              <Route path="/reinigung-schleswig-holstein" element={<SchleswigHolsteinReinigung />} />
              <Route path="/reinigung-heide" element={<HeideReinigung />} />
              <Route path="/reinigung-buesum" element={<BuesumReinigung />} />
              <Route path="/reinigung-toenning" element={<ToenningReinigung />} />
              <Route path="/reinigung-sankt-peter-ording" element={<SPOReinigung />} />
              <Route path="/reinigung-wesselburen" element={<WesselburenReinigung />} />
              <Route path="/reinigung-meldorf" element={<MeldorfReinigung />} />
              <Route path="/reinigung-friedrichstadt" element={<FriedrichstadtReinigung />} />
            </Routes>
          </div>
          <Footer />
          <CookieConsent />
          <Toaster position="top-right" />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
