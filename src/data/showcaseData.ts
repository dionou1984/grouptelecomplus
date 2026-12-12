export type AppCategory = 'Toutes' | 'Mobile Terrain' | 'Portail & Gestion' | 'Supervision NOC';

export interface DevelopedApp {
  id: string;
  number: string;
  title: string;
  category: Exclude<AppCategory, 'Toutes'>;
  platform: string;
  client: string;
  summary: string;
  features: string[];
  outcome: string;
  image: string;
}

export interface DevelopedWebsite {
  id: string;
  number: string;
  title: string;
  domainType: string;
  sector: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  image: string;
  featured?: boolean;
}

export type HardwareCategory =
  | 'Tous'
  | 'Commutateurs & Fibre'
  | 'Sécurité & SD-WAN'
  | 'Serveurs & VoIP';

export interface NetworkHardwareItem {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: Exclude<HardwareCategory, 'Tous'>;
  priceHT: number;
  availability: string;
  image: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
}

export const DEVELOPED_APPS: DevelopedApp[] = [
  {
    id: 'app-mobile-interventions',
    number: '01',
    title: 'GTP Field Ops — Suivi d’interventions en temps réel',
    category: 'Mobile Terrain',
    platform: 'iOS · Android · Web Dispatch',
    client: 'Équipes techniques & DSI multisites',
    summary:
      'Application mobile dédiée aux techniciens réseau et aux responsables informatiques pour suivre chaque dépêchement, la géolocalisation d’approche et la validation des procès-verbaux sur site.',
    features: [
      'Suivi horodaté en 5 étapes (Planifiée à Clôturée)',
      'Calcul dynamique de l’heure d’arrivée (ETA) sur site client',
      'Signature électronique directe du bon de réception client',
      'Synchronisation hors-ligne pour locaux techniques et sous-sols',
    ],
    outcome: 'Temps moyen d’intervention critique réduit de 42 % sur 120 sites',
    image: '/src/assets/images/app_mobile_field_ops_1797116799355.jpg',
  },
  {
    id: 'app-portail-facturation',
    number: '02',
    title: 'Portail Facturation & Suivi Comptable Automatisé',
    category: 'Portail & Gestion',
    platform: 'Web App Sécurisée · Export FEC',
    client: 'Directions financières PME & ETI',
    summary:
      'Application de gestion simplifiée des factures fournisseurs et clients avec imputation comptable automatique (PCG), suivi de TVA collectée/déductible et export FEC normé.',
    features: [
      'Génération instantanée de factures normalisées HT / TVA / TTC',
      'Calcul automatique de la TVA nette et calendrier fiscal CA3',
      'Règlement en ligne par virement ou prélèvement SEPA B2B',
      'Export direct au format Fichier des Écritures Comptables (FEC)',
    ],
    outcome: 'Clôture comptable mensuelle accélérée de 3 jours ouvrés',
    image: '/src/assets/images/web_portal_workspace_1797116802663.jpg',
  },
  {
    id: 'app-noc-supervision',
    number: '03',
    title: 'Console NOC — Supervision Fibre, SD-WAN & Alertes SLA',
    category: 'Supervision NOC',
    platform: 'Application Bureau & Mobile',
    client: 'Opérateurs & Réseaux d’Entreprise',
    summary:
      'Interface opérationnelle de surveillance des liens optiques, commutateurs cœurs de réseau et tunnels IPsec avec déclenchement automatique d’astreinte technique.',
    features: [
      'Mesure continue de latence et bascule automatique double fibre',
      'Inventaire matériel en temps réel par numéro de série et baie',
      'Ouverture automatisée de ticket d’intervention sur seuil critique',
    ],
    outcome: 'Disponibilité réseau maintenue à 99,98 % sur 18 mois',
    image: '/src/assets/images/hero_telecom_datacenter_1794843249421.jpg',
  },
];

export const DEVELOPED_WEBSITES: DevelopedWebsite[] = [
  {
    id: 'site-ecommerce-b2b',
    number: '01',
    title: 'Plateforme E-Commerce B2B Matériel Informatique & Télécoms',
    domainType: 'E-Commerce & Portail Client',
    sector: 'Distribution IT Professionnelle',
    summary:
      'Boutique en ligne intuitive et sécurisée permettant aux entreprises de commander commutateurs, serveurs, pare-feu et téléphonie IP avec gestion des garanties J+1 et facturation automatisée.',
    deliverables: [
      'Catalogue structuré avec fiches techniques et stock temps réel',
      'Tunnel de commande entreprise avec SIRET, TVA et paiement SEPA',
      'Espace client unifié reliant commandes, factures et interventions',
    ],
    outcome: 'Traitement des commandes matérielles divisé par 2,5',
    image: '/src/assets/images/web_portal_workspace_1797116802663.jpg',
    featured: true,
  },
  {
    id: 'site-vitrine-integration',
    number: '02',
    title: 'Site Vitrine Ingénierie Réseau & Infogérance',
    domainType: 'Site Vitrine Corporate',
    sector: 'Télécommunications B2B',
    summary:
      'Plateforme institutionnelle mettant en avant nos services d’architecture fibre optique, de téléphonie unifiée VoIP et de support technique 24/7 avec prise de rendez-vous d’audit.',
    deliverables: [
      'Présentation claire des pôles d’intégration et études de cas',
      'Formulaire d’audit technique qualifié et chiffrage sous 24h',
      'Optimisation SEO B2B et performance d’affichage native',
    ],
    outcome: '+140 % de demandes d’audits réseau qualifiées en 6 mois',
    image: '/src/assets/images/hero_telecom_datacenter_1794843249421.jpg',
  },
  {
    id: 'site-extranet-multisite',
    number: '03',
    title: 'Portail Extranet & Déploiement Multi-Entrepôts',
    domainType: 'Portail Web Sur Mesure',
    sector: 'Logistique & Santé',
    summary:
      'Portail web centralisé conçu pour piloter les déploiements de bornes Wi-Fi, switchs PoE et lignes SIP sur 12 à 40 sites géographiques depuis une interface unique.',
    deliverables: [
      'Tableau de suivi des raccordements par site et par bâtiment',
      'Archivage des schémas de brassage et procès-verbaux signés',
      'Accès sécurisé par profil DSI, acheteur et comptabilité',
    ],
    outcome: '100 % des sites raccordés sans interruption de production',
    image: '/src/assets/images/product_enterprise_switch_1794843249291.jpg',
  },
];

export const NETWORK_HARDWARE: NetworkHardwareItem[] = [
  {
    id: 'hw-switch-48sfp',
    sku: 'EST-SW-48SFP',
    name: 'Commutateur Cœur Fibre 48 Ports 10G SFP+',
    brand: 'Cisco Catalyst Series',
    category: 'Commutateurs & Fibre',
    priceHT: 2890,
    availability: 'En stock · Expédition 24h',
    image: '/src/assets/images/product_enterprise_switch_1794843249291.jpg',
    summary:
      'Commutateur administrable L3 haute densité avec double alimentation redondante et liaisons montantes 100G pour cœurs de réseau d’entreprise.',
    specs: [
      { label: 'Capacité de commutation', value: '1,76 Tbps' },
      { label: 'Interfaces optiques', value: '48x SFP+ 10G / 4x QSFP28' },
      { label: 'Alimentation', value: 'Double module Hot-Swap 715W' },
      { label: 'Garantie', value: '3 ans constructeur (option J+1)' },
    ],
  },
  {
    id: 'hw-firewall-sdwan',
    sku: 'EST-FW-SDW200',
    name: 'Appliance Pare-Feu & Routeur SD-WAN Multi-Fibre',
    brand: 'Fortinet FortiGate',
    category: 'Sécurité & SD-WAN',
    priceHT: 1790,
    availability: 'En stock · Expédition 24h',
    image: '/src/assets/images/product_firewall_router_1794843250373.jpg',
    summary:
      'Passerelle de sécurité périmétrique avec inspection SSL matérielle, bascule automatique double opérateur fibre/5G et VPN IPsec haute performance.',
    specs: [
      { label: 'Débit Pare-feu', value: '20 Gbps' },
      { label: 'Threat Protection', value: '3,6 Gbps' },
      { label: 'Ports WAN/LAN', value: '4x SFP+ 10G + 8x RJ45 GbE' },
      { label: 'Haute disponibilité', value: 'Clustering Actif / Passif' },
    ],
  },
  {
    id: 'hw-server-2u',
    sku: 'EST-SRV-2U64',
    name: 'Serveur Rack 2U Bi-Processeur NVMe',
    brand: 'Dell PowerEdge Enterprise',
    category: 'Serveurs & VoIP',
    priceHT: 4650,
    availability: 'En stock · Expédition 48h',
    image: '/src/assets/images/product_rack_server_1794843249404.jpg',
    summary:
      'Serveur de virtualisation et hébergement applicatif avec 12 baies NVMe U.3, 128 Go DDR5 ECC et double interface réseau 25GbE.',
    specs: [
      { label: 'Processeurs', value: '2x Intel Xeon Silver 16 cœurs' },
      { label: 'Mémoire vive', value: '128 Go DDR5 ECC' },
      { label: 'Stockage', value: '4x 1,92 To SSD NVMe Enterprise' },
      { label: 'Réseau', value: 'Dual 25GbE SFP28 + iDRAC9' },
    ],
  },
  {
    id: 'hw-voip-pack',
    sku: 'EST-VOIP-PRO8',
    name: 'Pack Téléphonie IP HD & Pieuvre Conférence',
    brand: 'Yealink Enterprise',
    category: 'Serveurs & VoIP',
    priceHT: 540,
    availability: 'En stock · Expédition 24h',
    image: '/src/assets/images/product_voip_workstation_1794843249713.jpg',
    summary:
      'Combiné SIP Gigabit PoE à écran couleur et terminal de conférence acoustique 360° prêt pour Trunk SIP, Microsoft Teams et 3CX.',
    specs: [
      { label: 'Protocole', value: 'SIP v2 · TLS / SRTP chiffré' },
      { label: 'Qualité audio', value: 'HD Opus · Réduction de bruit' },
      { label: 'Alimentation', value: 'PoE IEEE 802.3af' },
      { label: 'Déploiement', value: 'Zero-Touch Autoprovisioning' },
    ],
  },
  {
    id: 'hw-switch-poe24',
    sku: 'EST-SW-24POE',
    name: 'Switch Accès PoE+ 24 Ports 740W & Uplink Fibre',
    brand: 'Ubiquiti Pro Max',
    category: 'Commutateurs & Fibre',
    priceHT: 920,
    availability: 'En stock · Expédition 24h',
    image: '/src/assets/images/product_enterprise_switch_1794843249291.jpg',
    summary:
      'Commutateur d’accès rackable conçu pour alimenter bornes Wi-Fi professionnelles, caméras IP et postes VoIP avec liaisons montantes 10G.',
    specs: [
      { label: 'Ports PoE', value: '16x PoE+ 1G + 8x PoE++ 2.5G' },
      { label: 'Budget PoE total', value: '740 W' },
      { label: 'Liaisons fibre', value: '2x 10G SFP+' },
      { label: 'Châssis', value: 'Rackable 1U silencieux' },
    ],
  },
  {
    id: 'hw-sdwan-branch',
    sku: 'EST-FW-BR50',
    name: 'Routeur Sécurisé Agence & Sauvegarde 5G',
    brand: 'Fortinet FortiGate Branch',
    category: 'Sécurité & SD-WAN',
    priceHT: 890,
    availability: 'En stock · Expédition 24h',
    image: '/src/assets/images/product_firewall_router_1794843250373.jpg',
    summary:
      'Boîtier compact fanless pour agences distantes assurant le chiffrement VPN vers le siège et la continuité cellulaire 5G automatique.',
    specs: [
      { label: 'Débit VPN IPsec', value: '4,5 Gbps' },
      { label: 'Ports Ethernet', value: '8x RJ45 GbE + 2x SFP' },
      { label: 'Bascule secours', value: 'Modem 5G / LTE intégré' },
      { label: 'Administration', value: 'Centralisée via Cloud NOC' },
    ],
  },
];

export const COMPANY_PILLARS = [
  {
    number: '01',
    title: 'Ingénierie logicielle & web métier',
    description:
      'Nous concevons nos propres applications mobiles d’intervention, portails clients et outils de gestion comptable adaptés aux réalités terrain des entreprises.',
  },
  {
    number: '02',
    title: 'Fourniture & intégration réseau certifiée',
    description:
      'Nous sélectionnons, pré-configurons en atelier et déployons des équipements Cisco, Fortinet, Dell et Yealink garantis pour les environnements critiques.',
  },
  {
    number: '03',
    title: 'Accompagnement & support continu',
    description:
      'Un interlocuteur unique assure la continuité de vos infrastructures à Paris, Lyon et Rouen avec engagement de rétablissement sous 2 heures.',
  },
];

export function formatPriceHT(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
