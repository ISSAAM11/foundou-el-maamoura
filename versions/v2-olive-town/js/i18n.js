// Arabic lives in index.html. French and English are here, keyed by data-i.
const TEXT = {
  fr: {
    nav1: "Vidéos", nav2: "L’initiative", nav3: "La ville", nav4: "Contact",
    tag: "Nous filmons les histoires, les gestes et la beauté d’El Maamoura avant qu’ils ne s’oublient.",
    cta1: "Voir les vidéos", cta2: "Filmer avec nous",
    vH: "Les histoires déjà filmées",
    iH: "Foundou El Maamoura, c’est quoi ?",
    iL: "Un projet qui fait connaître le patrimoine culturel de la ville d’El Maamoura et met en lumière son histoire, ses traditions et sa beauté, par la création de contenu et le récit numérique.",
    i1t: "Histoire", i1: "La mémoire de la ville racontée par ses habitants : les lieux, les saints, les récits transmis.",
    i2t: "Traditions", i2: "La cueillette et la distillation du zhar, la mloukhia, le zgougou, le miad de l’Aïd : des gestes qui passent d’une génération à l’autre.",
    i3t: "Beauté", i3: "Le printemps, la lumière, les ruelles et la mer, vus par une génération qui filme.",
    cH: "El Maamoura, « le lieu habité »",
    cL: "Une ville côtière du Cap Bon, à quelques kilomètres de Nabeul, qui doit son nom au cap voisin, Ras Maamoura.",
    cP: "Selon le récit rapporté par l’historienne Lucette Valensi, trois hommes l’auraient fondée il y a environ huit siècles : deux venus du Maroc, et un de La Mecque nommé Baâtout. Baâtout y est encore un nom de famille courant.",
    p1t: "Sidi Ahmed Ben Daoued", p1: "Le mausolée que les habitants visitent à l’Aïd. Le festival d’été porte son nom.",
    p2t: "El Ksar", p2: "Le plus ancien quartier, avec ses ruelles étroites et ses maisons en pierre locale.",
    p3t: "La sebkha", p3: "94 hectares dans un site Ramsar protégé, où les oiseaux migrateurs s’arrêtent chaque hiver.",
    p4t: "La plage", p4: "Un long ruban de sable sur la Méditerranée, séparé de la sebkha par un cordon de dunes.",
    cS: "Sources : Wikipédia, fiche Ramsar (2007).",
    jH: "Derrière la caméra, les jeunes de JCI Maamoura",
    jL: "Foundou El Maamoura est un projet culturel numérique de JCI Maamoura, l’organisation locale de la Jeune Chambre Internationale.",
    jP: "La JCI réunit de jeunes citoyens de 18 à 40 ans dans plus de cent pays. Ils développent leur leadership en menant des projets utiles à leur communauté. À El Maamoura, nous avons choisi de commencer par la mémoire de notre ville.",
    kH: "Une histoire à raconter ? Filmons-la",
    kL: "Vous avez un savoir-faire, votre famille garde une tradition, ou votre entreprise veut soutenir le projet : écrivez-nous.",
    f0: "Je souhaite", f1: "Filmer une vidéo avec vous", f2: "Sponsoriser le projet",
    f3: "Nom ou entreprise", f4: "Téléphone ou e-mail", f5: "Votre idée en quelques lignes", f6: "Préparer mon message",
    r0: "Envoyer par e-mail", r1: "Votre message est prêt. Envoyez-le par e-mail, ou copiez-le pour nous l’envoyer sur Instagram ou Facebook.", r2: "Copier le message", r3: "Ouvrir Instagram",
    ft: "Un projet culturel numérique de JCI Maamoura, El Maamoura, Nabeul, Tunisie.", up: "Haut de page"
  },
  en: {
    nav1: "Videos", nav2: "The initiative", nav3: "The town", nav4: "Contact",
    tag: "We film the stories, customs and beauty of El Maamoura before they are forgotten.",
    cta1: "Watch the videos", cta2: "Film with us",
    vH: "Stories we have filmed",
    iH: "What is Foundou El Maamoura?",
    iL: "A project that shares the cultural heritage of El Maamoura and highlights its history, customs and beauty through creative content and digital storytelling.",
    i1t: "History", i1: "The town’s memory as its people tell it: the places, the saints, the stories handed down.",
    i2t: "Customs", i2: "Picking and distilling orange blossom, mloukhia, zgougou, the Eid miad: skills that pass from one generation to the next.",
    i3t: "Beauty", i3: "Spring, light, lanes and sea, through the eyes of a generation that films.",
    cH: "El Maamoura, “the inhabited place”",
    cL: "A coastal town in Cap Bon, a few kilometres from Nabeul, named after the nearby cape, Ras Maamoura.",
    cP: "In the account given by historian Lucette Valensi, three men founded it about eight centuries ago: two from Morocco, and one from Mecca named Baâtout. Baâtout is still a common family name here.",
    p1t: "Sidi Ahmed Ben Daoued", p1: "The shrine people visit at Eid. The summer festival carries his name.",
    p2t: "El Ksar", p2: "The oldest quarter, with narrow lanes and houses of local stone.",
    p3t: "The sebkha", p3: "94 hectares within a protected Ramsar site, where migrating birds stop every winter.",
    p4t: "The beach", p4: "A long ribbon of Mediterranean sand, separated from the sebkha by a line of dunes.",
    cS: "Sources: Wikipedia, Ramsar information sheet (2007).",
    jH: "Behind the camera, the young people of JCI Maamoura",
    jL: "Foundou El Maamoura is a digital culture project by JCI Maamoura, the local organisation of Junior Chamber International.",
    jP: "JCI brings together young citizens aged 18 to 40 in more than a hundred countries. They grow as leaders by running projects that serve their communities. In El Maamoura, we chose to start with our town’s memory.",
    kH: "Have a story? Let’s film it",
    kL: "Whether you practise a craft, your family keeps a tradition alive or your business wants to support the project, write to us.",
    f0: "I would like to", f1: "Film a video with you", f2: "Sponsor the project",
    f3: "Name or business", f4: "Phone or email", f5: "Your idea in a few lines", f6: "Prepare my message",
    r0: "Send by email", r1: "Your message is ready. Send it by email, or copy it and send it to us on Instagram or Facebook.", r2: "Copy message", r3: "Open Instagram",
    ft: "A digital culture project by JCI Maamoura, El Maamoura, Nabeul, Tunisia.", up: "Back to top"
  }
};

// Strings that only the script shows
const UI = {
  ar: { copied: "تم النسخ", failed: "حدّد النص وانسخه", prev: "السابق", next: "التالي", cats: { all: "الكل", zhar: "الزهر", food: "المذاق", feast: "الأعياد", town: "المدينة" } },
  fr: { copied: "Copié", failed: "Sélectionnez le texte pour le copier", prev: "Précédent", next: "Suivant", cats: { all: "Tout", zhar: "Le zhar", food: "Saveurs", feast: "Fêtes", town: "La ville" } },
  en: { copied: "Copied", failed: "Select the text to copy it", prev: "Previous", next: "Next", cats: { all: "All", zhar: "Orange blossom", food: "Flavours", feast: "Celebrations", town: "The town" } }
};

// To add a video: put its cover in assets/videos/<id>.jpg and add a line here.
const VIDEOS = [
  { id: "DeRF61asr24", date: "2026-10-09", cat: "food", ar: "مراحل تحضير الملوخية", fr: "La mloukhia, de la feuille à la poudre", en: "Mloukhia, from leaf to powder" },
  { id: "DXCgqGOjLfm", date: "2026-04-12", cat: "zhar", ar: "جمع الزهر في المعمورة", fr: "La cueillette du zhar", en: "Picking the orange blossom" },
  { id: "DctyZiLsV_K", date: "2026-08-31", cat: "feast", ar: "مجلس البُردة في جامع التوبة", fr: "La Burda à la mosquée Ettawba", en: "Burda recital at Ettawba mosque" },
  { id: "DWjrEUqF4cr", date: "2026-03-31", cat: "zhar", ar: "زهرة اللارنج، روح الربيع", fr: "La fleur de bigaradier, âme du printemps", en: "Bitter orange blossom, soul of spring" },
  { id: "DcnfjAlMPOn", date: "2026-08-29", cat: "food", ar: "تحضير الزقوقو في المعمورة", fr: "La préparation du zgougou", en: "Making zgougou" },
  { id: "DWR9MbsFMqb", date: "2026-03-24", cat: "feast", ar: "ميعاد المعمورة، ثالث أيام العيد", fr: "Le miad, troisième jour de l’Aïd", en: "The miad, third day of Eid" },
  { id: "DXSEQOXqUVS", date: "2026-04-18", cat: "zhar", ar: "تقطير زهرة النارنج", fr: "La distillation de la fleur d’oranger", en: "Distilling orange blossom water" },
  { id: "DYJ_R0esn6u", date: "2026-05-10", cat: "town", ar: "المعمورة في الربيع", fr: "El Maamoura au printemps", en: "El Maamoura in spring" },
  { id: "DWZnusYiF_P", date: "2026-03-27", cat: "feast", ar: "ميعاد المعمورة: لقاءات في السوق", fr: "Le miad : rencontres au marché", en: "The miad: meeting people at the market" },
  { id: "DeEw_0kOteQ", date: "2026-10-04", cat: "town", ar: "المعمورة بأسلوب الأنمي", fr: "El Maamoura façon anime", en: "El Maamoura, anime style" },
  { id: "DXkhz7ej40c", date: "2026-04-25", cat: "town", ar: "لقطات سريعة من المعمورة", fr: "El Maamoura en hyperlapse", en: "El Maamoura in hyperlapse" },
  { id: "DhfluI4MOdl", date: "2026-12-28", cat: "town", ar: "المعمورة 2026: عام من الحكايات", fr: "2026 : une année d’histoires", en: "2026: a year of stories" }
];
