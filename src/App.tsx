import { useState } from 'react';
import { AppsSection } from './components/AppsSection';
import { CompanySection } from './components/CompanySection';
import { HardwareSection } from './components/HardwareSection';
import { Navbar } from './components/Navbar';
import { WebsitesSection } from './components/WebsitesSection';

export default function App() {
  const [quoteSubject, setQuoteSubject] = useState('');

  const handleRequestQuoteForItem = (itemName: string) => {
    setQuoteSubject(itemName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Section 1 : Présentation des applications développées */}
        <AppsSection />

        {/* Section 2 : Présentation des sites développés */}
        <WebsitesSection />

        {/* Section 3 : Présentation du matériel réseau vendu */}
        <HardwareSection onRequestQuoteForItem={handleRequestQuoteForItem} />

        {/* Section 4 : Présentation de l'entreprise */}
        <CompanySection preselectedSubject={quoteSubject} />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display font-bold text-slate-900 text-sm">
              Group Telecom Plus
            </p>
            <p className="text-xs text-slate-500">
              SIRET 901 442 780 00019 · 28 Av. des Champs-Pierreux, 92000 Nanterre ·
              contact@grouptelecomplus.fr
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#applications" className="hover:text-slate-900 transition-colors">
              Applications
            </a>
            <a href="#sites" className="hover:text-slate-900 transition-colors">
              Sites web
            </a>
            <a href="#materiel" className="hover:text-slate-900 transition-colors">
              Matériel réseau
            </a>
            <a href="#entreprise" className="hover:text-slate-900 transition-colors">
              L’entreprise
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
