import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  formatPriceHT,
  NETWORK_HARDWARE,
  type HardwareCategory,
  type NetworkHardwareItem,
} from '../data/showcaseData';
import { ResilientImage } from './ResilientImage';

interface HardwareSectionProps {
  onRequestQuoteForItem: (itemName: string) => void;
}

const CATEGORIES: HardwareCategory[] = [
  'Tous',
  'Commutateurs & Fibre',
  'Sécurité & SD-WAN',
  'Serveurs & VoIP',
];

export function HardwareSection({ onRequestQuoteForItem }: HardwareSectionProps) {
  const [activeCategory, setActiveCategory] = useState<HardwareCategory>('Tous');
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<NetworkHardwareItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NETWORK_HARDWARE.filter((item) => {
      const matchCat =
        activeCategory === 'Tous' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <section
      id="materiel"
      className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <p className="text-xs font-medium text-blue-700">
              03. Matériel réseau vendu · Équipements professionnels certifiés
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Infrastructure réseau, serveurs, pare-feu et téléphonie IP
            </h2>
            <p className="text-sm text-slate-600 max-w-[62ch]">
              Matériel neuf d’entreprise disponible sur stock, livré et pré-configuré en
              atelier selon votre architecture réseau.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Référence, marque, modèle..."
              aria-label="Rechercher du matériel réseau"
              className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Catégories de matériel réseau"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="text-xs font-mono text-slate-500 tabular-nums">
            {filteredItems.length} équipement{filteredItems.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* 3-Column Hardware Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              Aucun équipement réseau trouvé pour cette recherche.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Tous');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="block w-full aspect-[4/3] bg-slate-100 overflow-hidden text-left border-b border-slate-200"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      fallbackTitle={item.name}
                    />
                  </button>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{item.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{item.sku}</span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-slate-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-left hover:text-blue-700 transition-colors"
                      >
                        {item.name}
                      </button>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatPriceHT(item.priceHT)}{' '}
                      <span className="text-xs font-sans font-normal text-slate-500">
                        HT
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">{item.availability}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Spécifications
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onRequestQuoteForItem(`${item.name} (${item.sku})`)
                      }
                      className="px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Devis
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Hardware Technical Spec Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hw-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <span className="text-xs text-slate-500 font-mono">
                {selectedItem.category} · {selectedItem.sku}
              </span>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                    fallbackTitle={selectedItem.name}
                  />
                </div>
                <div className="sm:col-span-7 space-y-2.5">
                  <p className="text-xs font-medium text-blue-700">
                    {selectedItem.brand}
                  </p>
                  <h3
                    id="hw-modal-title"
                    className="font-display text-xl font-bold text-slate-900"
                  >
                    {selectedItem.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedItem.summary}
                  </p>
                  <p className="pt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {formatPriceHT(selectedItem.priceHT)} HT
                    <span className="ml-2 text-xs font-sans font-normal text-slate-500">
                      ({selectedItem.availability})
                    </span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 mb-2.5">
                  Caractéristiques techniques
                </p>
                <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {selectedItem.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs"
                    >
                      <dt className="text-slate-500">{spec.label}</dt>
                      <dd className="font-mono font-semibold text-slate-900 text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const label = `${selectedItem.name} (${selectedItem.sku})`;
                    setSelectedItem(null);
                    onRequestQuoteForItem(label);
                  }}
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Demander un chiffrage
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
