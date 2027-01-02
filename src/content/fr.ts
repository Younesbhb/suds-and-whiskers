import type { Content } from "@/content/en";

export const fr: Content = {
  meta: {
    home: {
      title: "Toilettage pour chien et chat à Montréal | Suds & Whiskers",
      description:
        "Toilettage en douceur pour chiens et chats à Montréal : bain, coupe et griffes. Prix affichés, animaux nerveux bienvenus, ouvert le dimanche.",
    },
    services: {
      title: "Services de toilettage chien et chat",
      description:
        "Toilettage complet, bain et brossage, toilettage pour chat et soins à la carte à Montréal. Manipulation douce, prix confirmé avant de commencer.",
    },
    pricing: {
      title: "Tarifs de toilettage",
      description:
        "Prix de départ affichés par gabarit : petit chien, moyen, grand, très grand et chat. Prix final confirmé avant de commencer.",
    },
    gallery: {
      title: "Galerie avant / après",
      description:
        "Photos avant / après de toilettages de chiens et de chats. Glissez pour comparer.",
    },
    about: {
      title: "À propos de Nora, votre toiletteuse",
      description:
        "Nora toilette chiens et chats à Montréal, y compris les animaux nerveux et les premières visites. Ouvert du mardi au dimanche.",
    },
    contact: {
      title: "Contact et heures d'ouverture",
      description:
        "Suds & Whiskers, sur le Plateau à Montréal : heures d'ouverture, itinéraire et réservation en ligne.",
    },
    book: {
      title: "Réserver un rendez-vous",
      description:
        "Réservez un toilettage pour votre chien ou votre chat à Montréal. Décrivez votre animal, choisissez un moment, on vous rappelle pour confirmer.",
    },
    dog: {
      title: "Toilettage pour chien à Montréal",
      description:
        "Toilettage pour chien de toutes tailles à Montréal. Prix par gabarit, manipulation douce, photos avant / après. Ouvert le dimanche.",
    },
    cat: {
      title: "Toilettage pour chat à Montréal",
      description:
        "Toilettage pour chat à Montréal : tonte, démêlage, bain et griffes. Poil long, chats âgés et chats nerveux bienvenus.",
    },
  },

  nav: {
    services: "Services",
    pricing: "Tarifs",
    gallery: "Galerie",
    about: "À propos",
    contact: "Contact",
    mainLabel: "Navigation principale",
    mobileLabel: "Menu mobile",
    menuTitle: "Menu",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
    home: "Accueil",
    tagline: "Salon · Montréal",
    switchTo: "English",
    switchShort: "EN",
  },

  actions: {
    book: "Réserver",
    call: "Appeler",
    bookAppointment: "Réserver un rendez-vous",
    bookOnline: "Réserver en ligne",
    directions: "Obtenir l'itinéraire",
    allPrices: "Voir tous les tarifs",
  },

  hours: [
    { day: "Lundi", value: "Fermé", closed: true },
    { day: "Mardi", value: "9 h – 17 h", closed: false },
    { day: "Mercredi", value: "9 h – 17 h", closed: false },
    { day: "Jeudi", value: "9 h – 17 h", closed: false },
    { day: "Vendredi", value: "9 h – 17 h", closed: false },
    { day: "Samedi", value: "9 h – 17 h", closed: false },
    { day: "Dimanche", value: "9 h – 17 h", closed: false },
  ],
  hoursTitle: "Heures d'ouverture",
  byAppointment: "Sur rendez-vous. Fermé le lundi.",

  services: {
    "full-groom": {
      name: "Toilettage complet",
      short: "Bain, séchage à la main, coupe selon la race, griffes et finitions.",
      description:
        "Notre service signature. Votre chien passe au bain avec un shampoing adapté à son poil, est séché à la main, puis coupé aux ciseaux ou à la tondeuse selon sa race et vos préférences. Griffes, oreilles et finitions incluses.",
      alt: "Petit chien blanc pendant une coupe aux ciseaux",
      includes: [
        "Bain et shampoing adapté au poil",
        "Séchage doux à la main",
        "Coupe aux ciseaux ou à la tondeuse",
        "Griffes, oreilles et coussinets",
      ],
      priceNote: "selon le gabarit de votre chien",
    },
    "bath-brush": {
      name: "Bain et brossage",
      short:
        "Pour rafraîchir entre deux coupes : bain, séchage, brossage complet.",
      description:
        "L'entretien entre deux toilettages complets. Bain avec shampoing doux, séchage à la main, brossage en profondeur jusqu'au sous-poil, coupe de griffes et nettoyage des oreilles.",
      alt: "Chien mouillé dans un bain de toilettage professionnel",
      includes: [
        "Bain et shampoing doux",
        "Séchage à la main",
        "Brossage jusqu'au sous-poil",
        "Griffes et oreilles",
      ],
      priceNote: "selon le gabarit de votre chien",
    },
    "cat-grooming": {
      name: "Toilettage pour chat",
      short: "Bain ou toilettage complet, au rythme de votre chat.",
      description:
        "Les chats aussi ont droit à leur toilettage, à leur rythme. Manipulation calme, pauses au besoin, et une coupe adaptée au poil court comme au poil long. Idéal pour les persans et les maine coons qui font des nœuds.",
      alt: "Chat roux à poil long après son toilettage",
      includes: [
        "Manipulation calme et patiente",
        "Bain ou shampoing sans rinçage",
        "Démêlage et coupe au besoin",
        "Griffes incluses",
      ],
      priceNote: "bain ou toilettage complet",
    },
    "a-la-carte": {
      name: "Soins à la carte",
      short: "Griffes, oreilles ou coupe hygiénique, pour chiens et chats.",
      description:
        "Besoin d'un soin rapide sans toilettage complet ? On coupe les griffes, nettoie les oreilles ou fait une coupe hygiénique en une quinzaine de minutes, pour les chiens comme pour les chats. Appelez avant de passer : certains jours, c'est possible sur-le-champ.",
      alt: "Petit chien enveloppé dans une serviette après son bain",
      includes: [
        "Coupe de griffes",
        "Nettoyage des oreilles",
        "Coupe hygiénique",
        "Parfois possible le jour même",
      ],
      priceNote: "selon le soin choisi",
    },
  },

  serviceRow: {
    from: "À partir de {price}",
    book: "Réserver ce service",
    prices: "Voir la grille complète",
    details: "En détail : {name}",
  },

  prices: {
    size: "Gabarit",
    bath: "Bain et brossage",
    full: "Toilettage complet",
    from: "à partir de",
    perMinute: "{price} / min",
    note: "Taxes en sus. Ce sont des prix de départ. Le prix final dépend de l'état du poil, du comportement de l'animal et du temps réel de travail. On vous le confirme toujours avant de commencer, jamais après.",
    rows: {
      small: {
        name: "Petit chien",
        detail: "moins de 7 kg : chihuahua, yorkshire, bichon…",
      },
      medium: {
        name: "Chien moyen",
        detail: "7 à 18 kg : shih tzu, cocker, caniche…",
      },
      large: {
        name: "Grand chien",
        detail: "18 à 35 kg : golden, labrador, berger…",
      },
      giant: { name: "Très grand chien", detail: "35 kg et plus" },
      cat: {
        name: "Chat",
        detail: "poil court ou long, tonte comprise dans le complet",
      },
    },
    extras: {
      nails: "Coupe de griffes",
      ears: "Nettoyage des oreilles",
      sanitary: "Coupe hygiénique",
      dematting: "Démêlage supplémentaire",
    },
  },

  reviews: {
    "maine-coon": {
      text: "Oscar perd du poil pour trois chats. Il est revenu tout doux et de bonne humeur, et mes pantalons noirs n'ont jamais été aussi propres.",
      pet: "Oscar, maine coon",
    },
    "cat-nails": {
      text: "À la maison, lui couper les griffes demande deux personnes et une serviette. Ici, c'était fini avant même que j'aie dit bonjour.",
      pet: "Pepper, chatte à poil court",
    },
    "muddy-golden": {
      text: "On arrivait directement du parc à chiens, couverts de boue. Deux heures plus tard, j'avais un autre chien, et au prix convenu.",
      pet: "Biscotti, golden retriever",
    },
    "schnauzer-cut": {
      text: "Je suis arrivé avec une photo floue en disant “comme ça, mais plus court”. Elle a visé juste, sourcils compris.",
      pet: "Otto, schnauzer nain",
    },
  },

  faqs: [
    {
      id: "price",
      question: "Combien coûte un toilettage ?",
      answer:
        "Nos prix de départ sont affichés par gabarit, du petit chien au très grand. La grille complète est sur la page tarifs. Le prix exact dépend de l'état du poil et du temps de travail, et on vous le confirme avant de commencer, jamais après.",
    },
    {
      id: "cats",
      question: "Toilettez-vous les chats ?",
      answer:
        "Oui, et c'est une bonne partie de notre semaine : poil court ou long, persans, chats âgés, tonte complète ou simple démêlage. Beaucoup de salons refusent les chats. Ici, ils ont leur place, à leur rythme.",
    },
    {
      id: "not-right",
      question: "Et si la coupe ne correspond pas à ce que je voulais ?",
      answer:
        "On confirme la longueur et le style avec vous avant de commencer. Une photo de référence est le meilleur moyen de parler de la même chose. Si le résultat s'éloigne de ce qui a été convenu, dites-le sur place et on ajuste.",
    },
    {
      id: "mats",
      question: "Mon animal a beaucoup de nœuds. Que va-t-il se passer ?",
      answer:
        "On démêle ce qui peut l'être sans faire souffrir l'animal. Si le poil est trop feutré, on propose une coupe courte : c'est plus confortable et le poil repousse en santé. Un supplément de démêlage peut s'appliquer, toujours annoncé d'avance.",
    },
    {
      id: "nervous",
      question:
        "Mon animal est nerveux ou n'a jamais été toiletté. C'est possible ?",
      answer:
        "Oui. Chiens adoptés, chats qui détestent l'eau, premières visites : on en voit tout le temps. On va doucement, on fait des pauses, et on distrait l'animal plutôt que de le forcer.",
    },
    {
      id: "nails",
      question: "Et si mon animal bouge pendant la coupe de griffes ?",
      answer:
        "Ça arrive, même en faisant attention, et une griffe peut saigner un peu. On garde de la poudre coagulante à portée de main, et on vous le dit tout de suite.",
    },
    {
      id: "duration",
      question: "Combien de temps dure un toilettage ?",
      answer:
        "Comptez de 1 h à 3 h selon la taille, l'état du poil et l'humeur de l'animal. On vous prévient dès qu'il est prêt, pas besoin d'attendre sur place.",
    },
    {
      id: "tip",
      question: "Est-ce qu'on donne un pourboire ?",
      answer:
        "Ce n'est jamais obligatoire, et le prix affiché est le prix complet avant taxes. Certains le font, surtout quand l'animal a demandé beaucoup de patience. Les deux sont corrects.",
    },
    {
      id: "vaccines",
      question: "Mon animal doit-il être vacciné ?",
      answer:
        "On demande que les vaccins de base soient à jour, pour la sécurité de tous les animaux qui passent au salon.",
    },
  ],

  slider: {
    before: "Avant",
    after: "Après",
    label: "Comparer la photo avant et après le toilettage",
  },

  photos: {
    doodle: {
      name: "Doodle",
      caption: "Toilettage complet après un été de baignades",
      before: "Chien brun frisé avant son toilettage, le poil mouillé et emmêlé",
      after: "Chien doré frisé après son toilettage, propre et bien coupé",
    },
    white: {
      name: "Bichon croisé",
      caption: "Toilettage complet, coupe courte d'été",
      before:
        "Petit chien blanc avant son toilettage, le poil long devant les yeux",
      after:
        "Petit chien blanc après son toilettage, qui court dans l'herbe avec une coupe courte",
    },
    terrier: {
      name: "Terrier croisé",
      caption: "Bain, brossage et coupe aux ciseaux",
      before: "Terrier croisé avant son toilettage, le poil hirsute",
      after: "Terrier croisé après son toilettage, le poil net et brillant",
    },
  },

  snapshots: {
    cat: "Chat à poil long aux yeux bleus",
    poodle: "Caniche croisé fraîchement toiletté, couché au parc",
    "doodle-park": "Goldendoodle souriant après son toilettage",
    "green-towel": "Chien enveloppé dans une serviette verte après son bain",
    "orange-cat": "Chat roux à poil long qui regarde de côté",
    spaniel: "Épagneul couché dans l'herbe, le poil brillant",
    dachshund: "Teckel dans le bain, prêt pour son shampoing",
    shirt: "Petit chien toiletté portant une chemise à motifs",
    pug: "Carlin debout dans le bain pendant son toilettage",
  },

  home: {
    demoLine: {
      label: "Projet démo :",
      link: "voir la page de la propriétaire",
    },
    hero: {
      title: "Le toilettage en douceur\npour chiens et chats",
      subtitle: "Montréal · Ouvert le dimanche",
      scroll: "Faites défiler",
      bgAlt: "Goldendoodle souriant couché dans l'herbe au parc",
    },
    intro: {
      badge: "Animaux nerveux bienvenus",
      text: "Suds & Whiskers est un salon de toilettage pour chiens et chats sur le Plateau, à Montréal. Nora prend le temps qu'il faut, surtout avec les animaux nerveux et les chats à poil long, et vous confirme le prix avant de commencer.",
      points: [
        "Chiens et chats",
        "Ouvert le dimanche",
        "Un seul animal à la fois",
        "Une photo de votre animal après chaque visite",
      ],
      sliderCaption: "Glissez pour comparer avant et après",
    },
    services: {
      eyebrow: "Services",
      title: "Du bain rapide au toilettage complet",
      lead: "Chiens de toutes tailles, chats patients ou grincheux, et soins rapides sans toilettage complet.",
    },
    prices: {
      eyebrow: "Tarifs affichés",
      title: "Des prix clairs, confirmés avant de commencer",
      lead: "Pas de « ça dépend du chien ». Voici nos prix de départ par gabarit. Si votre animal demande plus de travail, on vous le dit avant, pas à la caisse.",
      more: "Voir les tarifs détaillés",
    },
    gallery: {
      eyebrow: "Avant / après",
      title: "Le travail parle de lui-même",
      lead: "Chaque animal repart avec sa photo, chiens comme chats. Glissez pour comparer.",
      more: "Voir toute la galerie",
    },
    how: {
      eyebrow: "Comment ça se passe",
      title: "Ce qui arrive à votre animal, étape par étape",
      lead: "La question que tout le monde se pose sans oser la poser : qu'est-ce qui se passe une fois que je repars ?",
      steps: [
        {
          title: "On regarde le poil ensemble",
          text: "À l'arrivée, on évalue l'état du poil et on confirme la longueur voulue, avec une photo de référence si vous en avez une. C'est aussi là qu'on vous donne le prix exact.",
        },
        {
          title: "Votre animal reste avec nous",
          text: "Bain, séchage, coupe, griffes et oreilles. Pas de course : on fait des pauses quand l'animal en a besoin, et on ne force jamais pour aller plus vite.",
        },
        {
          title: "Vous repartez avec sa photo",
          text: "On vous prévient dès qu'il est prêt, pas besoin d'attendre sur place. Et chaque animal a droit à sa séance photo avant de rentrer à la maison.",
        },
      ],
    },
    about: {
      eyebrow: "Votre toiletteuse",
      title: "Nora prend le temps que votre animal mérite",
      text: "Chez Suds & Whiskers, la patience passe avant la coupe. Chiens adoptés un peu timides, chiots qui gigotent, chats qui n'ont jamais été toilettés : ce sont les rendez-vous qu'on préfère.",
      promises: [
        "Chats bienvenus : poil long, persans, chats âgés",
        "Du temps pour les animaux nerveux, plutôt que de la contention",
        "Le prix confirmé avec vous avant le premier coup de ciseaux",
      ],
      badge: "Nora, propriétaire et toiletteuse",
      photoAlt: "Toiletteuse tenant un caniche fraîchement toiletté",
      more: "Faire connaissance",
    },
    reviews: {
      eyebrow: "Exemples d'avis",
      title: "Ce que les humains en disent",
      lead: "Les animaux nous le disent avec leur queue. Voici ce que diraient leurs humains.",
      note: "Ces avis ont été écrits pour cette démo. Suds & Whiskers n'est pas un vrai salon.",
      stars: "5 étoiles sur 5",
    },
    faq: {
      eyebrow: "Questions",
      title: "Les questions qu'on nous pose le plus",
      more: "Toutes les questions et les tarifs détaillés",
    },
    visit: {
      eyebrow: "Nous trouver",
      title: "Au cœur du Plateau",
      mapTitle: "Carte du Plateau-Mont-Royal, à Montréal",
    },
    cta: {
      title: "Un toilettage sans stress, ça commence par un bonjour.",
      text: "Parlez-nous de votre animal : sa race, son poil, ses petites manies. On vous propose un moment et un prix clair, sans engagement.",
    },
  },

  servicesPage: {
    eyebrow: "Services",
    title: "Un service pour chaque poil",
    lead: "Du rafraîchissement rapide au toilettage complet, toujours au rythme de votre animal. Prix de départ affichés, prix final confirmé avant de commencer.",
    pagesIntro: "Chien ou chat, chacun a sa page :",
    dogLink: "toilettage pour chien à Montréal",
    and: "et",
    catLink: "toilettage pour chat à Montréal",
  },

  pricingPage: {
    eyebrow: "Tarifs",
    title: "Des prix affichés. Oui, vraiment.",
    lead: "La plupart des salons répondent « ça dépend du chien ». Ici, vous savez à quoi vous attendre avant même d'appeler, et le prix exact est confirmé à l'arrivée, jamais après coup.",
    extrasTitle: "Soins à la carte",
    extrasLead:
      "Sans toilettage complet. Appelez : c'est parfois possible le jour même.",
    faqTitle: "Questions fréquentes",
    faqLead: "Des réponses sans détour.",
  },

  galleryPage: {
    eyebrow: "Galerie",
    title: "Avant et après",
    lead: "Glissez le curseur pour comparer.",
    photoNote:
      "Photos libres de droits utilisées pour cette démo : l'avant et l'après ne montrent pas le même animal.",
    snapshotsTitle: "Et quelques belles bouilles",
    snapshotsLead: "Propres, secs et prêts à rentrer à la maison.",
  },

  aboutPage: {
    eyebrow: "À propos",
    title: "Derrière les ciseaux : Nora",
    lead: "Chiens et chats, les nerveux compris, et une photo de votre animal avant de repartir.",
    photoAlt: "Séchage délicat d'un épagneul après son bain",
    paragraphs: [
      "Nora tient Suds & Whiskers à Montréal et toilette les chats aussi souvent que les chiens, ce qui est plus rare qu'on pense. Maine coons bien touffus, chats âgés, doodles, terriers, gros bergers : tout le monde est bienvenu.",
      "Ce qui compte le plus ici, ce n'est pas la coupe, c'est la patience. Un chiot qui ne tient pas en place, un chat qui n'a jamais été toiletté, un vieux chien qui se fatigue debout : ce sont les rendez-vous pour lesquels elle prévoit plus de temps.",
      "Et tout le monde repart avec une photo de son animal. Ça n'a l'air de rien, mais c'est ce que les gens montrent à leurs amis.",
    ],
    values: [
      {
        title: "La patience d'abord",
        text: "Chiens adoptés, chats qui détestent l'eau, premières visites. On va doucement, on fait des pauses, et on distrait l'animal plutôt que de le forcer.",
      },
      {
        title: "Les chats aussi",
        text: "Poil long, persans, chats âgés, tonte complète ou démêlage. Beaucoup de salons refusent les chats. Ici, ils sont une bonne partie de la semaine.",
      },
      {
        title: "La photo avant de repartir",
        text: "Chaque animal repart avec sa photo, pour se souvenir de sa belle coupe.",
      },
    ],
    banner: "Chiens et chats · Ouvert le dimanche · Un seul animal à la fois",
  },

  contactPage: {
    eyebrow: "Contact",
    title: "On vous répond entre deux coups de ciseaux",
    lead: "Le plus simple reste le téléphone. Si on est en plein toilettage, laissez un message et on vous rappelle la journée même.",
    phone: "Téléphone",
    email: "Courriel",
    address: "Adresse",
    gettingHere: "Comment venir",
    gettingHereText:
      "Le salon est sur le Plateau, à quelques minutes à pied du métro Mont-Royal. On reçoit des chiens et des chats de partout à Montréal.",
  },

  dogPage: {
    eyebrow: "Chiens",
    title: "Toilettage pour chien à Montréal",
    lead: "Suds & Whiskers est un salon de quartier pour les chiens de toutes tailles, du chihuahua au bouvier bernois.",
    paragraphs: [
      "Votre chien mérite mieux qu'un toilettage à la chaîne. Chez Suds & Whiskers, Nora s'occupe des chiens de toutes tailles, et surtout de ceux que les autres salons trouvent compliqués.",
      "Bain, coupe aux ciseaux ou à la tondeuse, griffes, oreilles : tout est fait sur place, sans précipitation, et votre chien repart avec sa photo. Les prix sont affichés par gabarit et confirmés avec vous avant le premier coup de ciseaux.",
      "Un chien adopté un peu timide, le premier toilettage d'un chiot, un vieux chien qui se fatigue debout : on prévoit plus de temps. Et on est ouvert le dimanche, quand la plupart des salons sont fermés.",
    ],
    perks: [
      {
        title: "Prix par gabarit",
        text: "Du chihuahua au bouvier : vous connaissez le prix de départ avant d'appeler, et le prix exact avant qu'on commence.",
      },
      {
        title: "Chiens nerveux bienvenus",
        text: "Des rendez-vous plus longs, un salon calme, un seul chien à la fois.",
      },
      {
        title: "Une photo à rapporter",
        text: "Pratique pour montrer à toute la famille, et pour expliquer la prochaine coupe.",
      },
    ],
    pricesEyebrow: "Tarifs chiens",
    pricesTitle: "Prix de départ, par gabarit",
    pricesLead: "Les prix pour chats et les soins à la carte sont sur la page tarifs.",
    exampleEyebrow: "Avant / après",
    exampleTitle: "Une image vaut mille mots",
    exampleLead: "Toilettage complet sur un poil frisé. Glissez pour comparer.",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Votre chien a besoin d'un toilettage ?",
    ctaButton: "Réserver pour mon chien",
  },

  catPage: {
    eyebrow: "Chats",
    title: "Toilettage pour chat à Montréal",
    lead: "Tonte, démêlage, bain et griffes, pour les chats à poil long comme à poil court.",
    paragraphs: [
      "Faire toiletter un chat, ce n'est pas évident : la plupart des salons prennent surtout des chiens. Chez Suds & Whiskers, les chats sont une habitude, pas une exception. Premiers toilettages, poils longs pleins de nœuds, chats âgés à tondre, chats qui préfèrent qu'on les laisse tranquilles.",
      "Nora travaille par étapes, avec des pauses, et trouve de quoi occuper le chat pendant qu'elle avance. Et votre chat repart avec sa photo.",
    ],
    perks: [
      {
        title: "Les chats ont leur place ici",
        text: "Beaucoup de salons ne prennent que les chiens, ou acceptent les chats à contrecœur. Ici, ils sont une bonne partie de la semaine : persans, maine coons, chats domestiques et chats âgés.",
      },
      {
        title: "Tonte et démêlage",
        text: "Poil feutré, nœuds sous le ventre ou derrière les oreilles : on démêle ce qui peut l'être, et on tond quand c'est plus doux que de tirer sur chaque nœud.",
      },
      {
        title: "Au rythme du chat",
        text: "On travaille par étapes, avec des pauses et des distractions. Un chat qui n'a jamais été toiletté ne se traite pas comme un chien.",
      },
    ],
    pricesEyebrow: "Tarifs chats",
    pricesTitle: "Prix de départ pour un chat",
    pricesLead:
      "Le prix final dépend de l'état du poil et du temps qu'il faut y passer. On le confirme avec vous avant de commencer.",
    reviewsTitle: "Ce que disent les propriétaires de chats",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Votre chat a besoin d'un toilettage ?",
    ctaButton: "Réserver pour mon chat",
  },

  bookPage: {
    title: "Réserver un rendez-vous",
    lead: "Nora vous rappelle pour confirmer l'heure exacte et le prix. Aucune carte de crédit demandée.",
    phoneTitle: "Plus rapide au téléphone ?",
    phoneText: "On répond entre deux toilettages, du mardi au dimanche.",
    stepsTitle: "Comment ça se passe",
    steps: [
      "Vous ajoutez vos animaux, puis choisissez leurs services, le jour et le moment.",
      "Nora vous rappelle pour confirmer l'heure exacte et le prix.",
      "Vous déposez votre animal, et on vous prévient dès qu'il est prêt.",
    ],
  },

  booking: {
    stepsLabel: "Étapes de réservation",
    steps: ["Animaux", "Services", "Jour et moment", "Coordonnées"],
    dog: "Chien",
    cat: "Chat",
    continue: "Continuer",

    petsTitle: "Pour qui est le rendez-vous ?",
    petsLead: "Ajoutez jusqu'à {max} animaux.",
    editPet: "Modifier {name}",
    removePet: "Retirer {name}",
    colon: "\u00a0:",
    petName: "Son nom *",
    petNamePlaceholder: "Maya",
    petWeight: "Son poids *",
    petBreed: "Sa race",
    breedPlaceholder: "Recherchez ou écrivez la race",
    breedSuggestions: "Races suggérées",
    breedNotFound:
      "Pas dans la liste ? Aucun souci, gardez ce que vous avez écrit.",
    save: "Enregistrer",
    addPet: "Ajouter cet animal",
    addAnother: "Ajouter un autre animal",
    cancel: "Annuler",

    whichServiceFor: "Quel service pour {name} ?",
    whichServiceForWho: "Quel service pour qui ?",
    severalPetsHint:
      "Choisissez les services d'un animal, puis confirmez pour passer au suivant.",
    onePetHint: "Vous pouvez en choisir plusieurs.",
    pickPet: "Choisissez un animal",
    servicesFor: "Services pour {name}",
    serviceForPet: "{service} pour {name}",
    showDetails: "Voir les détails",
    hideDetails: "Masquer les détails",
    backToPets: "Modifier les animaux",
    confirmFor: "Confirmer pour {name}",
    nextPet: "Animal suivant",

    loadingCalendar: "Chargement du calendrier…",
    pickDay: "Choisissez un jour",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    closed: "fermé",
    daysHint:
      "Ouvert du mardi au dimanche. Les réservations en ligne couvrent jusqu'à la fin du mois prochain.",
    pickPeriod: "Quel moment vous convient le mieux ?",
    periodHint:
      "L'heure exacte est toujours confirmée avec vous par téléphone. Vous indiquez simplement votre préférence.",
    backToServices: "Modifier les services",
    editDay: "Modifier le jour et le moment",

    yourName: "Votre nom *",
    yourNamePlaceholder: "Julie Tremblay",
    phone: "Téléphone *",
    phonePlaceholder: "514 555-0100",
    notesOne: "Quelque chose à savoir sur votre animal ?",
    notesMany: "Quelque chose à savoir sur vos animaux ?",
    notesPlaceholder:
      "Nerveux, nœuds derrière les oreilles, premier toilettage…",
    demoNotice:
      "Ceci est une démo : le salon n'existe pas et personne ne vous appellera. N'hésitez pas à inventer vos coordonnées. Les anciennes demandes sont supprimées automatiquement.",
    submit: "Envoyer ma demande",
    submitting: "Envoi…",
    errors: {
      invalid:
        "Quelque chose ne va pas. Vérifiez vos informations et réessayez.",
      rate: "Ça fait beaucoup de demandes en peu de temps. Réessayez dans une heure.",
      server:
        "On n'a pas pu enregistrer votre demande. Réessayez dans un instant.",
    },

    doneTitle: "Demande envoyée !",
    doneText: "{day} ({period}), pour {pets}.",
    backHome: "Retour à l'accueil",
    seeAsOwner: "Voir en tant que propriétaire",
    openingDemo: "Ouverture de la démo…",
    seeAsOwnerHint:
      "Ouvrez la page privée du salon, où vous pouvez l'accepter ou la refuser.",
  },

  periods: {
    morning: { label: "Début de matinée", hint: "9 h – 11 h" },
    "late-morning": { label: "Fin de matinée", hint: "11 h – 13 h" },
    afternoon: { label: "Début d'après-midi", hint: "13 h – 15 h" },
    "late-afternoon": { label: "Fin d'après-midi", hint: "15 h – 17 h" },
    flexible: { label: "Flexible", hint: "peu importe l'heure" },
  },

  footer: {
    text: "Toilettage pour chiens et chats à Montréal. On prend le temps, on affiche les prix, et votre animal rentre propre et calme.",
    contact: "Coordonnées",
    explore: "Explorer",
    dog: "Toilettage pour chien",
    cat: "Toilettage pour chat",
    owner: "Connexion propriétaire",
    fictional:
      "Suds & Whiskers est une entreprise fictive, créée comme projet personnel. L'adresse, le téléphone, les prix et les avis sont inventés.",
  },

  admin: {
    title: "Demandes de réservation",
    loginTitle: "Connexion propriétaire",
    loginLead:
      "C'est ici que la propriétaire voit les demandes de réservation, et les accepte ou les refuse.",
    demoTitle: "Juste de passage ?",
    demoText:
      "Ouvrez la page comme la propriétaire, sans mot de passe. Vous verrez des exemples de demandes et celles envoyées depuis ce navigateur. Personne d'autre ne voit les vôtres, sauf l'auteur du site.",
    demoButton: "Essayer la démo",
    openingDemo: "Ouverture de la démo…",
    ownerTitle: "Propriétaire",
    password: "Mot de passe",
    signIn: "Se connecter",
    signingIn: "Connexion…",
    wrongLogin: "Courriel ou mot de passe incorrect.",
    tooManyTries: "Trop d'essais. Attendez une minute et réessayez.",
    loginFailed: "La connexion n'a pas fonctionné. Réessayez dans un instant.",
    signOut: "Se déconnecter",
    signingOut: "Déconnexion…",
    backToSite: "Retour au site",
    demoBanner:
      "Mode démo : des exemples de demandes, plus celles envoyées depuis ce navigateur. Essayez d'en accepter ou d'en refuser une.",
    tabs: { pending: "Nouvelles", accepted: "Acceptées", declined: "Refusées" },
    tabsLabel: "Demandes par statut",
    empty: {
      pending: "Aucune nouvelle demande.",
      accepted: "Aucune demande acceptée pour l'instant.",
      declined: "Aucune demande refusée.",
    },
    sample: "Exemple",
    received: "Reçue le",
    accept: "Accepter",
    decline: "Refuser",
    undo: "Remettre dans les nouvelles",
    saving: "Enregistrement…",
  },
};
