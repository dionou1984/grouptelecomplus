import { useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { DEVELOPED_WEBSITES, type DevelopedWebsite } from '../data/showcaseData';
import { ResilientImage } from './ResilientImage';

export function WebsitesSection() {
  const [selectedSite, setSelectedSite] = useState<DevelopedWebsite | null>(null);

  const featuredSite = DEVELOPED_WEBSITES.find((s) => s.featured) ?? DEVELOPED_WEBSITES[0];
  const secondarySites = DEVELOPED_WEBSITES.filter((s) => s.id !== featuredSite.id);

  return (
    <section
      id="sites"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <p className="text-xs font-medium text-blue-700">
              02. Sites développés · Architecture Web &amp; E-Commerce B2B
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight max-w-2xl">
              Plateformes web, boutiques en ligne et portails clients livrés
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-[44ch]">
            Chaque site est conçu sur mesure pour connecter la vente de matériel, la
            présentation des services réseau et l’espace client.
          </p>
        </div>

        {/* Featured Website Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
          <div className="lg:col-span-6 min-h-[260px] bg-slate-100">
            <ResilientImage
              src={featuredSite.image}
              alt={featuredSite.title}
              className="w-full h-full lg:h-full object-cover"
              fallbackTitle={featuredSite.title}
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono">{featuredSite.number}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredSite.domainType}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredSite.sector}</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {featuredSite.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {featuredSite.summary}
              </p>

              <ul className="pt-2 space-y-2">
                {featuredSite.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-800">
                {featuredSite.outcome}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSite(featuredSite)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
              >
                <span>Voir la fiche projet</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Websites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondarySites.map((site) => (
            <article
              key={site.id}
              className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ResilientImage
                    src={site.image}
                    alt={site.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={site.title}
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono">{site.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{site.domainType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{site.sector}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {site.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{site.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-700">{site.outcome}</span>
                <button
                  type="button"
                  onClick={() => setSelectedSite(site)}
                  className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                >
                  Consulter
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Website Details Modal */}
      {selectedSite && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <span className="text-xs text-slate-500 font-mono">
                {selectedSite.number} · {selectedSite.domainType}
              </span>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedSite(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <h3
                  id="site-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedSite.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedSite.summary}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 mb-2.5">
                  Périmètre livré
                </p>
                <ul className="space-y-2">
                  {selectedSite.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Résultat client : </span>
                {selectedSite.outcome}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
