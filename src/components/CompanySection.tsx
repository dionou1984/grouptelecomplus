import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_PILLARS } from '../data/showcaseData';
import { ResilientImage } from './ResilientImage';

interface CompanySectionProps {
  preselectedSubject: string;
}

export function CompanySection({ preselectedSubject }: CompanySectionProps) {
  const [company, setCompany] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setSubject(`Demande de devis : ${preselectedSubject}`);
      setReference(null);
    }
  }, [preselectedSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!company.trim() || !fullName.trim()) {
      setError('Veuillez indiquer le nom de votre entreprise et votre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail professionnelle valide.');
      return;
    }
    if (!message.trim()) {
      setError('Veuillez préciser votre besoin afin que notre équipe puisse vous répondre.');
      return;
    }
    setReference(`EST-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <section id="entreprise" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading + Company Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-medium text-blue-700">
              04. Présentation de l’entreprise · Group Telecom Plus
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Un partenaire unique pour vos logiciels, réseaux et équipements IT
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Fondée par des ingénieurs télécoms et architectes logiciels,{' '}
              <strong className="font-semibold text-slate-900">
                Group Telecom Plus
              </strong>{' '}
              accompagne les entreprises dans leur transformation numérique complète : du
              développement d’applications métier et plateformes web jusqu’à la fourniture
              de matériel réseau critique et l’infogérance sur site.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Basés à Nanterre avec des équipes d’intervention déployées à Paris, Lyon et
              Rouen, nous garantissons à nos clients une maîtrise de bout en bout sans
              intermédiaire.
            </p>

            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>28 Av. des Champs-Pierreux, 92000 Nanterre</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span className="font-mono">+33 1 86 95 42 10</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>contact@grouptelecomplus.fr</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_telecom_datacenter_1794843249421.jpg"
                alt="Centre d'opérations réseau et baies télécoms Group Telecom Plus"
                className="w-full h-full lg:h-full object-cover"
                fallbackTitle="Centre d'opérations Group Telecom Plus"
              />
            </div>
          </div>
        </div>

        {/* 4-column Key Company Figures */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-slate-50 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              140+
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              Entreprises clientes équipées
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              PME, ETI, cliniques et entrepôts logistiques
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              99,98 %
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              Disponibilité réseau mesurée
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Supervision continue par notre centre NOC
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              &lt; 2 heures
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              Délai d’intervention sur site
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Astreinte technique Île-de-France, Lyon &amp; Rouen
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              24h
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              Expédition matériel en stock
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Pré-configuration atelier incluse sur demande
            </p>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPANY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="border border-slate-200 rounded-xl p-6 space-y-3 bg-white"
            >
              <p className="font-mono text-xs text-blue-700 font-semibold">
                {pillar.number}. Engagement
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Contact & Quote Block */}
        <div
          id="contact"
          className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium text-blue-700">
              Contact direct &amp; chiffrage
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Parlons de votre projet applicatif, web ou réseau
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Décrivez votre besoin (développement d’application, création de site ou
              commande de matériel réseau). Un interlocuteur technique vous répond sous 24
              heures ouvrées.
            </p>
          </div>

          <div className="lg:col-span-7">
            {reference ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h4 className="font-display text-base font-bold">
                    Message envoyé — Référence {reference}
                  </h4>
                </div>
                <p className="text-sm text-emerald-900">
                  Merci {fullName}. Votre demande pour <strong>{company}</strong> a bien
                  été transmise à l’équipe Group Telecom Plus.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReference(null);
                    setCompany('');
                    setFullName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100"
                >
                  Envoyer un nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-company"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Entreprise
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex. Nexa Logistics SAS"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Nom &amp; Prénom
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex. Marc Delacroix"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      E-mail professionnel
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.fr"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Objet
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex. Application, Site web ou Matériel réseau"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Votre message
                  </label>
                  <textarea
                    id="c-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez vos besoins, quantités ou délais souhaités..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors"
                  >
                    Envoyer la demande
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
