import type { SquiggleTone } from "@/components/site/Squiggle";

// Contenu des 3 offres — une seule source pour la page d'accueil et les pages offres.
// Typographie voulue par Vanessa : pas de point en fin de phrase, une espace avant « … ».
// Dans les textes : \n = retour à la ligne, **mot** = gras, « – » / « • » en début de ligne = puce.

export const BOOKING_URL = "#rdv"; // TODO: remplacer par le lien de prise de RDV (Calendly, etc.)

export type OfferSlug = "clarte" | "stabilite" | "serenite";
export type OfferTone = "orange" | "amber" | "sand";

export interface Step {
  title: string;
  duration: string;
  text: string;
}

export interface Result {
  label: string;
  text: string;
}

export interface Pillar {
  title: string;
  text: string;
  result?: string;
}

export interface Bonus {
  title: string;
  scope?: string;
  goal: string;
  benefit: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Offer {
  slug: OfferSlug;
  number: string;
  name: string;
  tagline: string;
  tone: OfferTone;
  stage: string;
  heroLead: string;
  heroPoints: string[];
  cardSummary: string;
  cardPoints: string[];
  introTitle: string;
  intro: string;
  extraInfo?: string;
  situation?: string[];
  ideal?: string;
  pillarsTitle: string;
  pillars: Pillar[];
  pillarsNote?: string;
  /** « Comment se déroule … » : l'audit, la structuration, l'accompagnement */
  stepsNoun: string;
  steps: Step[];
  /** Petit libellé au-dessus de « Vous repartez avec » */
  resultsEyebrow: string;
  results: Result[];
  bonuses: Bonus[];
  before: string;
  after: { label?: string; text: string }[];
  included: string;
  priceLabel: string;
  priceNote: string;
  payment: string;
  discounts: string[];
  forYou: string[];
  notForYou: string[];
  includes: string[];
  excludes: string[];
  faq: Faq[];
  closing: string;
  seo: { title: string; description: string };
}

export const EXPERTISE = {
  years: "25 ans",
  groups: "6 groupes",
  companies: "23 entreprises",
};

export const DIAGNOSTIC = [
  "Vous ou vos collaborateurs, avez une méconnaissance des RH (c'est normal, ce n'est pas votre métier) qui conduit à des erreurs ou des oublis : paies, visites médicales, périodes d'essai, disciplinaire, mutuelles, contrats de travail, panneau d'affichage …",
  "C'est fatigant et stressant de toujours se demander si vous faites les choses correctement ou non, s'il y a un risque ou non. Vous vous sentez seul, dépassé, avec la peur de mal faire, de l'oubli, d'un redressement ou des prud'hommes",
  "Vous n'avez pas le temps de mettre en place une organisation pour y pallier. Le temps passe, et vous vous demandez régulièrement si vous êtes en conformité RH",
];

export const IDEAL =
  "Vous êtes animé par le goût d'entreprendre, la liberté de piloter votre activité et la passion de votre cœur de métier. Vous développez une entreprise qui vous ressemble, qui prend soin de vos collaborateurs et fait les choses correctement. Vous êtes rassuré sur vos obligations légales, vous externalisez la complexité administrative RH et vous bénéficiez du soutien neutre et bienveillant d'un tiers de confiance, qui comprend votre réalité sans vous juger et vous aide à poser un cadre clair";

export const IDEAL_POINTS = [
  "Sécurité",
  "Cadre",
  "Clarté",
  "0 charge mentale",
  "Simplicité",
  "Regard neutre",
  "Conformité",
  "0 stress",
];

export const REALITY: { title: string; text: string }[] = [
  {
    title: "La solitude du dirigeant",
    text: "Aucun relais en interne pour arbitrer, et le poids de devoir tout gérer de front : stratégie, finance, management",
  },
  {
    title: "La peur de l'erreur",
    text: "Submergé par la complexité des lois et la paperasserie, avec la peur constante de ne pas être « dans les clous » ou d'affronter les prud'hommes",
  },
  {
    title: "La gestion humaine de plus en plus compliquée",
    text: "Les relations du quotidien, les caractères, les tensions, et la lourdeur des situations de conflit ou de séparation",
  },
  {
    title: "Le mode pompier",
    text: "Un temps fou passé sur les RH, dans l'urgence permanente, alors que vous préféreriez vous concentrer sur votre cœur de métier",
  },
];

// La méthode des 4R n'apparaît que sur la page STABILITÉ.
export const METHOD_4R: Pillar[] = [
  {
    title: "Risqué",
    text: "Traitement en priorité des risques physiques humains, doublés de risques pénal, financier et d'arrêt ou de réduction de production",
    result: "Écarter les plus gros risques",
  },
  {
    title: "Ruineux",
    text: "Intervention sur le volet financier lourd, une fois les plus gros risques écartés",
    result: "Sécuriser la situation financière",
  },
  {
    title: "Rapide",
    text: "Implémentation des éléments rapides à déployer",
    result: "Maximiser le taux de conformité globale",
  },
  {
    title: "Reste",
    text: "Finalisation de l'ensemble des éléments du périmètre",
    result: "Finaliser la structuration RH",
  },
];

export const TESTIMONIAL = {
  quote:
    "De par sa rigueur, son implication professionnelle, sa discrétion, sa productivité et sa capacité à gérer les litiges prud'homaux, Vanessa a le profil idéal pour ce poste. C'est une personne de confiance que je recommande vivement",
  author: "Directeur Général",
  company: "Groupe ESUS",
  context: "8 ans dans cette entreprise en tant que RRH",
};

export const DISCOUNTS = [
  { value: "-5 %", text: "sur CLARTÉ si CLARTÉ et STABILITÉ\nsont souscrites simultanément" },
  {
    value: "-5 %",
    text: "sur STABILITÉ - Confort si SÉRÉNITÉ\nest souscrite au plus tard le jour de sa restitution",
  },
  { value: "-10 %", text: "sur CLARTÉ si les 3 offres\nsont souscrites simultanément" },
];

export const STABILITE_OPTIONS = {
  features: [
    "Vos outils de suivi",
    "Toutes vos données saisies pour vous dans vos outils de suivi",
    "Vos trames types",
    "Trames réalisées sur votre papier en-tête",
    "Structuration de votre dossier du personnel",
    "Vos documents du personnel renommés et classés",
  ],
  essentiel: [true, false, true, false, true, false],
  confort: [true, true, true, true, true, true],
};

const CLOSING =
  "J'espère sincèrement pouvoir contribuer à vous permettre d'y voir\nplus clair et avancer vers votre conformité RH";

const DISCOUNT_CLARTE = [
  "-5 % sur CLARTÉ si CLARTÉ et STABILITÉ sont souscrites simultanément",
  "-10 % sur CLARTÉ si les 3 offres sont souscrites simultanément",
];

const PAYMENT_MISSION = "Acompte à la signature — Solde à la fin de la mission";

const TARGET =
  "Dirigeant d'une TPE/PME jusqu'à 40 salariés\n(ou cumulés sur plusieurs sociétés), en France,\nsans responsable RH dédié";

export const OFFERS: Offer[] = [
  {
    slug: "clarte",
    number: "01",
    name: "CLARTÉ",
    tagline: "L'audit RH",
    tone: "orange",
    stage: "Voir clair",
    heroLead:
      "Obtenez une vision à 360° de vos RH.\nOn identifie précisément ce qui fonctionne, ce qui vous met en risque et le plan d'actions à déployer, par ordre de priorités",
    heroPoints: [
      "Vous bénéficierez d'un regard expert, extérieur et neutre",
      "Vous saurez précisément si votre gestion RH est conforme aux obligations réglementaires",
      "Et si ce n'est pas le cas, vous saurez combien cela pourrait vous coûter, poste par poste, et les actions à mener pour l'éviter",
    ],
    cardSummary:
      "Une vision à 360° de vos RH : ce qui fonctionne, ce qui vous met en risque, et le plan d'actions par priorités",
    cardPoints: [
      "Audit exhaustif, jusqu'aux petites lignes",
      "Risques chiffrés, poste par poste",
      "Plan d'actions priorisé (méthode des 4R)",
    ],
    introTitle: "C'est tout l'intérêt de CLARTÉ",
    intro:
      "Un audit complet de vos pratiques RH, mené par une experte extérieure et neutre, pour savoir enfin où vous en êtes — sans jugement",
    pillarsTitle: "CLARTÉ repose\nsur 3 piliers fondamentaux",
    pillars: [
      {
        title: "Une méthode rigoureuse",
        text: "Un audit exhaustif, jusqu'aux petites lignes du papier en-tête des contrats de travail",
      },
      {
        title: "Une vision 360°",
        text: "25 ans d'expérience RH et paie, dans des domaines d'activité variés, qui me permettent d'avoir une vision d'ensemble",
      },
      {
        title: "Un chiffrage précis",
        text: "Le chiffrage de vos risques actuels encourus, poste par poste :\nPaie, contrats, visites médicales …",
      },
    ],
    stepsNoun: "l'audit",
    steps: [
      {
        title: "RDV de clarification",
        duration: "1 h",
        text: "Vous partagez vos sujets chauds en lien avec l'audit.\nNous définissons ensemble le périmètre de l'audit et je vous communique le tarif",
      },
      {
        title: "Accès et partage des données",
        duration: "30 min",
        text: "Un rendez-vous pour organiser l'accès aux documents nécessaires à l'audit",
      },
      {
        title: "Réalisation de l'audit",
        duration: "Selon le périmètre",
        text: "Analyse complète et rédaction du compte-rendu chiffré",
      },
      {
        title: "RDV de restitution",
        duration: "1 h",
        text: "Présentation des points impactants classés par priorité avec la méthode des 4R\n(Risqué → Ruineux → Rapide → Reste) et des préconisations",
      },
    ],
    resultsEyebrow: "À la fin du parcours CLARTÉ",
    results: [
      { label: "Compte-rendu", text: "Un compte-rendu chiffré de ce qui est en conformité ou non" },
      {
        label: "Vision & clarté",
        text: "Une visibilité totale sur les risques et les conformités, avec les préconisations d'actions prioritaires et secondaires",
      },
      {
        label: "Posture & sécurité",
        text: "Un regard lucide et serein sur votre situation RH, pour décider de la suite en toute connaissance de cause, sans crainte d'une erreur, d'un oubli ou d'une amende",
      },
      {
        label: "Système & structure",
        text: "Un service RH audité, sans jugement, par une experte RH fiable jouant le rôle de tiers de confiance",
      },
      {
        label: "Décisions financières",
        text: "Vous saurez précisément combien les non-conformités pourraient vous coûter, poste par poste, et les actions à mener pour l'éviter",
      },
    ],
    bonuses: [
      {
        title: "Mise en relation avec un expert IPRP qualifié",
        scope: "Si nécessaire",
        goal: "Vous orienter vers un Intervenant en Prévention des Risques Professionnels qualifié",
        benefit: "Compléter l'audit par un regard spécialisé quand la situation le demande",
      },
    ],
    before:
      "Submergé par la complexité des lois, la paperasserie et la peur constante de l'erreur réglementaire, juridique ou des prud'hommes. Seul face à vos responsabilités, aux tensions de management et à l'urgence permanente, vous manquez de visibilité et de structure. Les oublis conduisent à des erreurs, avec un stress permanent et la peur d'un redressement",
    after: [
      {
        text: "Une visibilité totale sur les risques et la conformité, apportant sécurité, cadre, clarté et décharge mentale. Des propositions de solutions concrètes, sans jargon technique, pour vous sentir soutenu, apaiser votre stress et poser un regard lucide et serein sur votre situation RH",
      },
    ],
    included:
      "Un accompagnement individuel comprenant un RDV de clarification (1 h), un RDV d'accès et partage de données (30 min) et un RDV de restitution (1 h), en visio ou en présentiel selon la distance de Jargeau (45), ainsi qu'un compte-rendu chiffré et des préconisations d'actions — bonus IPRP inclus si nécessaire",
    priceLabel: "Tarif forfaitaire",
    priceNote: "Montant fixe, défini lors du RDV de clarification selon le périmètre",
    payment: PAYMENT_MISSION,
    discounts: DISCOUNT_CLARTE,
    forYou: [
      TARGET,
      "Vous cherchez à auditer votre entreprise,\nsans devenir expert RH",
      "Vous souhaitez vous appuyer sur une experte RH",
    ],
    notForYou: ["Entreprises de plus de 50 salariés", "Secteurs d'activité : Industrie et GMS"],
    includes: [
      "RDV de restitution de 1 h",
      "Compte-rendu chiffré de ce qui est en conformité ou non",
      "Préconisations d'actions prioritaires et secondaires",
      "RDV d'accès aux données\n(30 min)",
    ],
    excludes: [
      "Pas de mise en conformité opérationnelle\n(l'offre STABILITÉ le prévoit)",
      "Pas d'audit sur les RPS (Risques PsychoSociaux)",
    ],
    faq: [
      {
        q: "Ça a fonctionné jusqu'à présent : pas de redressement, pas de prud'hommes",
        a: "Les dirigeants qui tenaient ce discours l'ont regretté le jour où c'est arrivé. Le coût d'un audit est dérisoire comparé au coût d'un prud'hommes ou d'un redressement. Et votre tranquillité d'esprit n'a pas de prix",
      },
      {
        q: "Mon expert-comptable s'occupe déjà de mes RH, pourquoi un audit ?",
        a: "Votre expert-comptable est un partenaire précieux, notamment sur la paie et les déclarations sociales. CLARTÉ est complémentaire : j'examine l'ensemble de vos pratiques RH du quotidien (contrats, visites médicales, périodes d'essai, disciplinaire, affichage obligatoire …), au plus près de votre organisation et de vos équipes",
      },
      {
        q: "Combien de temps vais-je devoir y consacrer ?",
        a: "Environ 2 h 30 de rendez-vous : 1 h de clarification, 30 min pour organiser l'accès aux données et 1 h de restitution. L'analyse et la rédaction du compte-rendu chiffré sont réalisées de mon côté, en autonomie",
      },
      {
        q: "Combien coûte l'audit ?",
        a: "CLARTÉ est un forfait au montant fixe, défini lors du RDV de clarification selon le périmètre de l'audit. Vous connaissez le tarif avant de vous engager",
      },
      {
        q: "Suis-je obligé de poursuivre avec STABILITÉ ?",
        a: "Non, CLARTÉ peut se suivre indépendamment. Vous repartez avec un compte-rendu chiffré et un plan d'actions priorisé, que vous pouvez mettre en œuvre vous-même ou avec mon accompagnement",
      },
      {
        q: "L'audit se fait-il à distance ou sur place ?",
        a: "Les rendez-vous ont lieu en visio ou en présentiel, selon la distance de Jargeau (45)",
      },
    ],
    closing:
      "CLARTÉ a pour unique objectif de vous offrir une vision à 360°\nde vos RH, en identifiant ce qui fonctionne, vos risques et le plan d'actions à déployer par ordre de priorités",
    seo: {
      title: "CLARTÉ — L'audit RH pour TPE & PME | Vanessa Allain",
      description:
        "Audit RH à 360° : conformité, risques chiffrés poste par poste et plan d'actions priorisé, par une experte RH de 25 ans d'expérience.",
    },
  },
  {
    slug: "stabilite",
    number: "02",
    name: "STABILITÉ",
    tagline: "Le cadre et les outils",
    tone: "amber",
    stage: "Structurer",
    heroLead:
      "Fini le flou et la dispersion. On pose des bases solides, des processus clairs et des outils de suivi, pour gérer vos RH facilement et rapidement au quotidien",
    heroPoints: [
      "Vous saurez exactement les tâches à réaliser :\nEntrée et sortie d'un collaborateur, accident du travail, disciplinaire …",
      "Vous trouverez rapidement la bonne trame de contrat pour le bon statut, la bonne convocation pour la bonne sanction",
      "Vous n'aurez plus peur d'oublier une échéance :\nVisites médicales, formations obligatoires, entretiens professionnels, déclarations …",
    ],
    cardSummary:
      "Des bases solides, des processus clairs et des outils de suivi\n**2 options : Essentiel ou Confort**",
    cardPoints: [
      "Dossier du personnel structuré",
      "Trames types",
      "Tableaux de suivi",
    ],
    introTitle: "C'est ce que permet STABILITÉ",
    intro:
      "Le service qui pose des bases solides, des processus clairs et des outils de suivi pour les dirigeants de TPE/PME\n2 options : STABILITÉ - Essentiel et STABILITÉ - Confort",
    situation: [
      "Vous ne savez pas où classer les documents, que vous cherchez en permanence",
      "Vous copiez-collez le contrat du salarié précédent et vous le bricolez",
    ],
    pillarsTitle: "STABILITÉ, la méthode des 4R\npour déterminer les priorités de mise en conformité",
    pillarsNote:
      "Les priorités sont déterminées ensemble, grâce aux résultats de l'audit (le cas échéant), à nos échanges et à mon expérience terrain",
    pillars: METHOD_4R,
    stepsNoun: "la structuration",
    steps: [
      {
        title: "Clarifier les attentes",
        duration: "1 h",
        text: "Identifier les sujets chauds et prioritaires, reprendre les résultats de l'audit le cas échéant, réfléchir au périmètre et au support (dossiers Windows ou Notion)",
      },
      {
        title: "Définir le périmètre",
        duration: "30 min",
        text: "Arrêter le périmètre de la structuration RH et le support choisi, et vous communiquer le tarif",
      },
      {
        title: "Structuration",
        duration: "Selon le périmètre",
        text: "Je conçois les livrables et rédige le compte-rendu",
      },
      {
        title: "Restitution",
        duration: "1 h",
        text: "Présentation de la structuration avec les dossiers, les trames et les tableaux de suivi. Partage des préconisations et proposition d'accompagnement",
      },
    ],
    resultsEyebrow: "À la fin du parcours STABILITÉ",
    results: [
      {
        label: "Capacité opérationnelle",
        text: "**Essentiel** : une organisation claire, les supports, les tableaux de suivi et les conseils pour vous mettre aux normes\n**Confort** : un système RH structuré, clé en main et conforme, avec vos propres données saisies",
      },
      {
        label: "Système & structure",
        text: "– Un dossier du personnel (avec ou sans Notion) avec des sous-dossiers thématiques : identité, visite médicale, formation, disciplinaire …\n– Des tableaux de suivi complets\n– Des trames :\n• Contrats de travail et avenants avec tous les articles adéquats selon la convention collective, déclinés par activité et par statut\n• Convocations et notifications par type de sanction …",
      },
      {
        label: "Ressenti",
        text: "Vous êtes libéré de la petite voix permanente de la peur de l'oubli ou de l'erreur. C'est apaisant, rassurant et satisfaisant",
      },
    ],
    bonuses: [
      {
        title: "Mails types de pré-onboarding selon les statuts",
        scope: "Essentiel & Confort",
        goal: "Offrir à vos nouveaux embauchés une bonne expérience collaborateur",
        benefit:
          "Faciliter les embauches et la rétention, et diffuser une bonne image de l'entreprise, en interne comme à l'extérieur",
      },
      {
        title: "Checklist embauche opérationnelle",
        scope: "Confort uniquement",
        goal: "Sécuriser les embauches, ne rien oublier et éviter les conséquences d'un risque",
        benefit: "Vous savez exactement ce que vous devez faire et où vous en êtes. Vous gagnez du temps",
      },
    ],
    before:
      "Vous savez que vous n'êtes pas aux normes sur tous les aspects RH, par manque de temps. Contrats, avenants, disciplinaire … tout est éparpillé, classé dans le premier dossier venu. Vous perdez du temps à chercher des trames à gauche et à droite, ou vous bricolez le contrat du salarié précédent. Vous avez peur de vous tromper, d'oublier quelque chose, et que cela se retourne contre vous",
    after: [
      {
        label: "Essentiel",
        text: "Une organisation claire. Les supports, les tableaux de suivi et les conseils pour vous mettre aux normes. Vous savez où ranger et trouver vos documents, et vous avez toutes les trames nécessaires",
      },
      {
        label: "Confort",
        text: "Un système RH structuré, clé en main et conforme : tableaux remplis avec vos données, documents centralisés, classés et renommés, trames sur votre papier en-tête. Vous retrouvez de la disponibilité mentale",
      },
    ],
    included:
      "Un accompagnement individuel comprenant 1 h de rendez-vous de restitution et un compte-rendu\n**Essentiel** : structuration vierge, vos données sont saisies par vous-même\n**Confort** : réalisation de l'intégralité du travail de structuration à votre place, jusqu'à la saisie de vos données collaborateurs et le classement des documents",
    priceLabel: "Facturation au TJM",
    priceNote: "Taux journalier, selon le périmètre défini ensemble",
    payment: PAYMENT_MISSION,
    discounts: DISCOUNT_CLARTE,
    forYou: [
      TARGET,
      "Vous cherchez à structurer votre entreprise,\nsans devenir expert RH",
      "Vous souhaitez vous appuyer sur une experte RH",
    ],
    notForYou: [
      "Essentiel :\n– Entreprises de plus de 50 salariés\n– Secteurs Industrie et GMS",
      "Confort : dirigeants n'ayant pas préalablement souscrit à l'offre CLARTÉ (prérequis obligatoire)",
    ],
    includes: [
      "Essentiel : vos outils de suivi, vos trames types, la structuration de votre dossier du personnel",
      "Confort : tout l'Essentiel + vos données saisies pour vous, les trames sur votre papier en-tête, vos documents renommés et classés",
    ],
    excludes: [
      "Essentiel : pas de mise en conformité opérationnelle, ni de mise en application avec vos propres données\n(Confort le prévoit)",
      "Pas d'audit des collaborateurs, ni de baromètre social (SÉRÉNITÉ le prévoit)",
      "Pas de mise à jour automatique liée à l'évolution réglementaire (SÉRÉNITÉ le prévoit)",
      "Pas de mise en conformité rétroactive sur des éléments juridiques du passé qui ne peuvent plus être rattrapés",
    ],
    faq: [
      {
        q: "Pourquoi faut-il avoir réalisé CLARTÉ avant STABILITÉ - Confort ?",
        a: "CLARTÉ permet d'identifier ce qui est conforme, ce qui doit être corrigé et les priorités d'action dans votre entreprise. STABILITÉ - Confort s'appuie sur cet audit pour mettre en place un système RH structuré avec vos propres données. Sans cette vision préalable de votre situation, je ne peux pas garantir la conformité RH sur le périmètre défini ensemble",
      },
      {
        q: "Quelle différence entre Essentiel et Confort ?",
        a: "Avec **Essentiel**, je mets en place la structure vierge : dossier du personnel, trames types et tableaux de suivi, puis vous saisissez vous-même vos données. Avec **Confort**, je réalise l'intégralité du travail à votre place, jusqu'à la saisie de vos données collaborateurs, le classement de vos documents et les trames sur votre papier en-tête",
      },
      {
        q: "Combien de temps vais-je devoir y consacrer ?",
        a: "Comptez 1 h pour clarifier vos attentes, 30 min pour définir le périmètre et 1 h de restitution. Je conçois les livrables en autonomie. Avec Confort, je prends aussi en charge la saisie et le classement : le temps investi au départ vous fait ensuite gagner du temps au quotidien",
      },
      {
        q: "Sur quel support la structuration est-elle réalisée ?",
        a: "Sur des dossiers Windows ou sur Notion, selon ce qui vous convient le mieux. Nous le choisissons ensemble lors du premier rendez-vous",
      },
      {
        q: "J'ai déjà une assistante qui gère l'administratif, est-ce utile ?",
        a: "Oui, STABILITÉ lui donne un cadre clair : des trames adaptées, des tableaux de suivi et un classement logique. Elle gagne en efficacité et en sécurité, et vous savez précisément où en sont vos obligations",
      },
      {
        q: "Mes trames seront-elles mises à jour quand la réglementation change ?",
        a: "Les trames sont conformes au moment de la structuration. La mise à jour liée à l'évolution réglementaire n'est pas incluse dans STABILITÉ : elle est prévue dans l'offre SÉRÉNITÉ",
      },
    ],
    closing:
      "STABILITÉ a pour seul objectif de vous faire bénéficier d'un service RH structuré, qui vous permettra de sécuriser, gérer facilement et rapidement vos RH au quotidien",
    seo: {
      title: "STABILITÉ — Structuration RH pour TPE & PME | Vanessa Allain",
      description:
        "Dossier du personnel, trames types et tableaux de suivi : un service RH structuré et conforme, en option Essentiel ou Confort.",
    },
  },
  {
    slug: "serenite",
    number: "03",
    name: "SÉRÉNITÉ",
    tagline: "1 RH externalisée dédiée",
    tone: "sand",
    stage: "Déléguer",
    heroLead:
      "Vous n'êtes plus seul. Vous confiez la RH à une experte qui assure votre conformité réglementaire. Vous vous libérez du temps précieux, tout en sécurisant votre entreprise",
    heroPoints: [
      "Un service RH externalisé et dédié, toujours en conformité (mise à jour réglementaire intégrée)",
      "Vos missions RH du quotidien traitées selon vos besoins, sur un périmètre défini ensemble",
      "Des conseils sur les points qui vous posent question :\nQuelle sanction appliquer, comment la rédiger, quand la remettre … et comment éviter de mettre en place une sanction ?",
    ],
    cardSummary:
      "Vous confiez la RH à une experte dédiée qui assure votre conformité réglementaire, à la fréquence dont vous avez besoin",
    cardPoints: [
      "Missions RH du quotidien prises en charge",
      "Évolutions réglementaires intégrées",
      "Un co-pilote neutre qui vous conseille",
    ],
    introTitle: "C'est ce que vous offre SÉRÉNITÉ",
    intro: "Le service qui vous permet de confier la RH à une experte\nqui assure votre conformité réglementaire",
    extraInfo: "Fréquence : à déterminer selon vos besoins (ex. : 1 jour par semaine)",
    situation: [
      "Grâce à CLARTÉ, vous savez ce qui est conforme, ce qui doit être corrigé et dans quel ordre. Grâce à STABILITÉ - Confort, vos RH sont à jour et traitées",
      "Sauf que vous n'avez pas le temps de gérer le quotidien : une embauche, une sortie, du disciplinaire, les entretiens professionnels …",
      "Vous vous sentez seul face aux décisions, vous avez besoin d'écoute et de conseils. Et la peur de passer à côté de quelque chose persiste",
    ],
    ideal:
      "Vous avez juste envie de travailler sans entrave et de retrouver du plaisir à exercer votre métier. Pouvoir souffler, retrouver la liberté que vous vouliez en vous mettant à votre compte. Partager votre vision et vos doutes avec un tiers de confiance, diriger plus sereinement, être disponible pour vos équipes et consacrer votre énergie là où elle crée le plus de valeur : votre entreprise et sa croissance",
    pillarsTitle: "SÉRÉNITÉ, la touche finale",
    pillarsNote: "SÉRÉNITÉ repose sur la continuité des étapes précédentes",
    pillars: [
      { title: "CLARTÉ", text: "L'audit : vous savez où vous en êtes et quelles sont vos priorités" },
      { title: "STABILITÉ - Confort", text: "La structuration : vos RH sont organisées, à jour et conformes" },
      { title: "SÉRÉNITÉ", text: "L'externalisation : une RH dédiée gère votre quotidien et vous conseille" },
    ],
    stepsNoun: "l'accompagnement",
    steps: [
      {
        title: "Présentation de l'offre",
        duration: "30 min",
        text: "À la suite de la restitution STABILITÉ - Confort : présentation du tarif et de l'offre, avec une proposition de durée de mission et de fréquence d'intervention selon vos besoins",
      },
      { title: "Poser le cadre", duration: "30 min", text: "Nous définissons ensemble le cadre de l'intervention" },
      { title: "Externalisation", duration: "En continu", text: "Exécution de l'externalisation de vos RH" },
    ],
    resultsEyebrow: "Avec le parcours SÉRÉNITÉ",
    results: [
      {
        label: "Capacité opérationnelle",
        text: "Un service RH externalisé et dédié, le traitement des missions du quotidien selon vos besoins, la prise en charge des évolutions réglementaires",
      },
      { label: "Gain de temps", text: "Vous avez délégué toute la gestion des RH, et cela vous libère du temps" },
      {
        label: "Sérénité",
        text: "Adieu la charge mentale des oublis et des erreurs. Vous pilotez l'esprit tranquille, avec un co-pilote qui connaît son métier, vous soutient, vous conseille et a un avis neutre",
      },
      {
        label: "Conformité RH",
        text: "Un service RH externalisé et dédié, toujours en conformité (mise à jour réglementaire intégrée)",
      },
      {
        label: "Décisions financières",
        text: "Un soutien sur-mesure pour piloter l'entreprise, à la fréquence exacte dont vous avez besoin",
      },
    ],
    bonuses: [
      {
        title: "Checklist sorties",
        goal: "Offrir à vos salariés sortants une bonne expérience collaborateur",
        benefit: "Faciliter les sorties et diffuser une bonne image de l'entreprise, en interne comme à l'extérieur",
      },
      {
        title: "Ce qu'il faut dire et ne pas dire en entretien",
        scope: "Rupture conventionnelle, licenciement",
        goal: "Sécuriser la partie disciplinaire et éviter les conséquences d'un risque",
        benefit:
          "Baisser votre charge mentale, savoir précisément quoi dire et ne pas dire, et réduire votre temps de préparation",
      },
    ],
    before:
      "Vous savez ce qui est conforme et vos RH sont structurées. Mais vous n'avez pas le temps de gérer le quotidien, vous vous sentez seul face aux décisions et vous avez besoin d'écoute. Même moins stressé, vous l'êtes toujours un peu : les RH sont complexes et la peur de passer à côté de quelque chose persiste",
    after: [
      {
        text: "Vous avez délégué toute la gestion des RH et cela vous libère du temps. Adieu la charge mentale des oublis et des erreurs. Vous pilotez votre entreprise l'esprit tranquille, avec un co-pilote qui connaît son métier, qui vous soutient, qui vous conseille et qui a un avis neutre",
      },
    ],
    included:
      "Un service RH externalisé et dédié : le traitement des missions RH du quotidien selon vos besoins (périmètre à définir), la prise en charge des évolutions réglementaires, un soutien sur-mesure pour piloter votre entreprise, à la fréquence exacte dont vous avez besoin",
    priceLabel: "Facturation au TJM",
    priceNote: "Taux journalier, selon la fréquence d'intervention",
    payment: "Le 15 de chaque mois",
    discounts: [
      "-5 % sur STABILITÉ - Confort si SÉRÉNITÉ est souscrite au plus tard le jour de la restitution de STABILITÉ - Confort",
      "-10 % sur CLARTÉ si les 3 offres sont souscrites simultanément",
    ],
    forYou: [
      "Vous êtes dirigeant et avez préalablement souscrit à l'offre STABILITÉ - Confort (prérequis obligatoire)",
    ],
    notForYou: ["Vous n'avez pas encore réalisé STABILITÉ - Confort"],
    includes: [
      "Un service RH externalisé et dédié",
      "Le traitement des missions RH du quotidien\n(périmètre à définir)",
      "La prise en charge des évolutions réglementaires",
      "Un soutien sur-mesure pour piloter l'entreprise, à la fréquence dont vous avez besoin",
    ],
    excludes: [
      "Pas de mise en conformité rétroactive sur des éléments juridiques du passé qui ne peuvent plus être rattrapés",
    ],
    // Questions-réponses rédigées à partir de la fiche « Répondre aux objections des dirigeants »
    faq: [
      {
        q: "Pourquoi faut-il avoir réalisé CLARTÉ et STABILITÉ - Confort avant SÉRÉNITÉ ?",
        a: "CLARTÉ identifie les risques et les actions à mener, puis STABILITÉ - Confort met vos RH en ordre avec vos propres données. SÉRÉNITÉ prend ensuite le relais pour gérer vos RH au quotidien et maintenir leur conformité dans le temps. Sans cet audit et cette structuration préalables, je ne peux pas garantir la conformité RH sur le périmètre défini ensemble",
      },
      {
        q: "Mon expert-comptable s'occupe déjà de mes RH",
        a: "C'est très bien, il dispose certainement de compétences solides sur la paie, les déclarations sociales et les questions réglementaires. Mais intervient-il physiquement dans votre entreprise ? Connaît-il personnellement vos salariés ? Mon rôle n'est pas de le remplacer : j'interviens sur les sujets RH du quotidien, au contact de votre organisation et de vos équipes. Nous travaillons de manière complémentaire",
      },
      {
        q: "Chez moi, tout le monde s'entend bien",
        a: "C'est une très bonne chose. Mais une bonne ambiance apparente ne donne pas toujours une vision complète des relations humaines. Avez-vous régulièrement l'occasion d'échanger individuellement avec vos collaborateurs ? Se sentent-ils suffisamment en confiance pour vous parler lorsqu'une difficulté apparaît ? Un regard extérieur et neutre aide à préserver ce climat",
      },
      {
        q: "Je n'ai jamais eu de prud'hommes, pourquoi payer pour un problème que je n'ai pas ?",
        a: "Et tant mieux ! Mais avez-vous toujours la même proximité avec vos collaborateurs qu'au début de votre activité ? Vos responsables vous font-ils remonter les difficultés, ou seulement les informations du quotidien ? Mon rôle ne consiste pas seulement à prévenir les litiges : je vous aide à préserver de bonnes relations de travail et à identifier les difficultés avant qu'elles ne prennent trop d'importance",
      },
      {
        q: "Combien de temps vais-je devoir vous consacrer ?",
        a: "Nous définissons ensemble le cadre de l'intervention et sa fréquence (par exemple 1 jour par semaine). Je traite ensuite vos missions RH en autonomie et je vous sollicite pour les décisions qui vous reviennent. Le temps que vous passiez à répondre aux questions de vos salariés, à chercher des documents ou à gérer les imprévus, vous le récupérez",
      },
      {
        q: "Je n'ai que quelques salariés, je n'ai pas besoin d'un service RH",
        a: "Vous n'avez pas besoin d'un responsable RH à temps plein. Mais aujourd'hui, qui s'occupe des entretiens professionnels, des visites médicales, du suivi des dossiers du personnel ? Qui accompagne vos responsables face à une difficulté avec un salarié ? SÉRÉNITÉ vous apporte ces compétences RH à la fréquence dont vous avez besoin, sans créer de poste permanent",
      },
      {
        q: "Je préfère gérer mes salariés moi-même",
        a: "Et vous avez raison de vouloir garder la main sur vos équipes : vous connaissez votre entreprise mieux que personne. Je ne prends pas les décisions à votre place. Je vous apporte un appui sur les sujets RH qui vous prennent du temps, et un avis neutre quand vous en avez besoin",
      },
      {
        q: "J'ai déjà une assistante qui gère tout ça",
        a: "Très bien. Elle s'occupe sans doute du suivi administratif. SÉRÉNITÉ intervient aussi sur les questions d'organisation, de management, de disciplinaire et de relations humaines, avec la mise à jour réglementaire intégrée. Je peux également l'épauler, pour qu'elle dispose de toutes les ressources nécessaires",
      },
      {
        q: "Je n'ai pas le budget pour une RH externalisée",
        a: "Je comprends, quand on dirige une petite entreprise, chaque dépense compte. SÉRÉNITÉ est facturée au TJM, à la fréquence exacte dont vous avez besoin : vous ne payez que le temps réellement consacré à vos RH, sans les charges d'un poste permanent",
      },
      {
        q: "Pourquoi vous plutôt qu'un autre consultant RH ?",
        a: "J'ai exercé pendant 25 ans en RRH et paie, en lien direct avec les dirigeants, dans des domaines d'activité variés, auprès de 6 groupes, soit 23 entreprises au total. Mais le plus important, c'est que ma façon de travailler corresponde à vos attentes : c'est tout l'objet du RDV découverte",
      },
    ],
    closing:
      "SÉRÉNITÉ n'a qu'un seul objectif : que vous ne soyez plus seul. Vous confiez la RH à une experte qui assure votre conformité réglementaire, et vous libérez du temps précieux tout en\nsécurisant votre entreprise",
    seo: {
      title: "SÉRÉNITÉ — RH externalisée dédiée | Vanessa Allain",
      description:
        "Une RH externalisée et dédiée pour votre TPE/PME : missions du quotidien, conformité réglementaire à jour et conseils neutres.",
    },
  },
];

export const CLOSING_WORDS = CLOSING;

export function getOffer(slug: OfferSlug): Offer {
  const offer = OFFERS.find((o) => o.slug === slug);
  if (!offer) throw new Error(`Offre inconnue : ${slug}`);
  return offer;
}

// Couleur dominante de chaque offre (encarts, pages, boutons du menu) :
// CLARTÉ = orange de la bannière, STABILITÉ = jaune du contour photo, SÉRÉNITÉ = beige du parcours.
// Même structure pour les 3 offres, seules les couleurs changent.
export interface ToneClasses {
  /** Fond dominant + couleurs de texte adaptées (utilitaire surface-* de styles.css) */
  surface: string;
  /** Bouton de l'offre dans le menu du haut */
  nav: string;
  /** Pastilles et coches posées sur le fond de l'offre */
  badge: string;
  /** Bordure de l'encart */
  border: string;
  /** Variante du bouton principal sur ce fond */
  cta: "cta" | "ctaLight";
  /** Bouton « Découvrir … » de l'encart offre */
  cardCta: "cta" | "ctaLight" | "ctaAmber";
  /** Couleur des rubans sur ce fond */
  squiggle: SquiggleTone;
  /** Fond des cartes « blanches » posées sur la page de l'offre */
  card: string;
  /** Texture ajoutée à toute la page (CLARTÉ porte déjà la texture de la bannière) */
  page: string;
  /** Fonds clairs qui alternent d'une section à l'autre sur la page de l'offre */
  panels: [string, string, string, string];
}

export const TONE: Record<OfferTone, ToneClasses> = {
  orange: {
    surface: "surface-clarte",
    nav: "bg-brand-ember text-on-brand hover:bg-brand-red",
    badge: "bg-brand-yellow text-brand-red",
    border: "border-brand-ember",
    cta: "ctaLight",
    cardCta: "ctaLight",
    squiggle: "amber",
    card: "bg-card",
    page: "",
    panels: ["bg-card", "bg-brand-cream", "bg-brand-sand", "bg-brand-rose-soft"],
  },
  amber: {
    surface: "surface-stabilite",
    nav: "bg-brand-amber text-brand-red hover:bg-brand-yellow",
    badge: "bg-brand-red text-brand-yellow",
    border: "border-brand-amber",
    cta: "cta",
    cardCta: "cta",
    squiggle: "orange",
    card: "bg-brand-sand",
    page: "texture",
    panels: ["bg-card", "bg-brand-cream", "bg-brand-rose-soft", "bg-brand-sand"],
  },
  sand: {
    surface: "surface-serenite",
    nav: "border border-brand-amber bg-brand-sand text-brand-red hover:bg-brand-cream",
    badge: "bg-brand-orange text-on-brand",
    border: "border-brand-amber",
    cta: "cta",
    cardCta: "ctaAmber",
    squiggle: "amber",
    card: "bg-card",
    page: "texture",
    panels: ["bg-card", "bg-brand-cream", "bg-brand-rose-soft", "bg-background"],
  },
};
