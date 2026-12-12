import { useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import {
  DEVELOPED_APPS,
  type AppCategory,
  type DevelopedApp,
} from '../data/showcaseData';
import { ResilientImage } from './ResilientImage';

const APP_FILTERS: AppCategory[] = [
  'Toutes',
  'Mobile Terrain',
  'Portail & Gestion',
  'Supervision NOC',
];

export function AppsSection() {
  const [filter, setFilter] = useState<AppCategory>('Toutes');
  const [selectedApp, setSelectedApp] = useState<DevelopedApp | null>(null);

  const visibleApps =
    filter === 'Toutes'
      ? DEVELOPED_APPS
      : DEVELOPED_APPS.filter((app) => app.category === filter);

  return (
    <section
      id="applications"
      className="pt-10 sm:pt-14 pb-16 sm:pb-20 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Intro Hero + Section 1 Lead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-blue-700">
                01. Applications développées · Ingénierie logicielle B2B
              </p>

              <h1
                className="font-display font-bold text-slate-900 tracking-tight leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Applications métier conçues pour les équipes terrain et financières
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-[58ch]">
                Group Telecom Plus développe ses propres solutions applicatives pour
                piloter les interventions techniques en mobilité, automatiser la facturation
                client et superviser vos liaisons réseau en temps réel.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#materiel"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <span>Découvrir le matériel réseau</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#entreprise"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>À propos de l’entreprise</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>iOS &amp; Android natif</span>
              <span aria-hidden="true">·</span>
              <span>Synchronisation temps réel</span>
              <span aria-hidden="true">·</span>
              <span>Hébergement sécurisé en France</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/app_mobile_field_ops_1797116799355.jpg"
                alt="Application mobile de suivi des interventions techniques et supervision réseau"
                className="w-full h-full lg:h-full object-cover"
                fallbackTitle="Application Mobile Suivi Interventions"
              />
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div
            role="tablist"
            aria-label="Filtrer les applications développées"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            {APP_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs font-mono text-slate-500 tabular-nums">
            {visibleApps.length} application{visibleApps.length > 1 ? 's' : ''} déployée
            {visibleApps.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleApps.map((app) => (
            <article
              key={app.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ResilientImage
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={app.title}
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono">{app.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{app.platform}</span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                    {app.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{app.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-700 truncate">
                  {app.outcome}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedApp(app)}
                  className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                >
                  Détails
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* App Details Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <span className="text-xs text-slate-500 font-mono">
                {selectedApp.number} · {selectedApp.platform}
              </span>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedApp(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <h3
                  id="app-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedApp.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedApp.summary}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 mb-2.5">
                  Fonctionnalités principales
                </p>
                <ul className="space-y-2">
                  {selectedApp.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Impact mesuré : </span>
                {selectedApp.outcome}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
