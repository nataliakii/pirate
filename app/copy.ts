export const HERO_PHOTO = "/pirate/brand-og.jpg";

export const SITE_URL = "https://pirate-cat.nataliaki.eu";

export const PHONE_TEL = "tel:+380681003771";
export const PHONE_LABEL = "+380 68 100 37 71";
export const PHONE_IE_TEL = "tel:+353852709605";
export const PHONE_IE_LABEL = "+353 85 270 96 05";
export const EMAIL = "nataliakireewa@gmail.com";
export const EMAIL_MAILTO = "mailto:nataliakireewa@gmail.com";
export const DONATE_URL = "https://send.monobank.ua/jar/8mxMUKnQnP";

export type { Lang } from "./i18n";
export { DEFAULT_LANG, isLang, langs } from "./i18n";
import type { Lang } from "./i18n";

export function urlForLang(lang: Lang): string {
  return `${SITE_URL}/${lang}`;
}

export const ogLocale: Record<Lang, string> = {
  en: "en_US",
  el: "el_GR",
  es: "es_ES",
};

export const shots: {
  src: string;
  alt: Record<Lang, string>;
  /** CSS object-position so the subject stays in frame */
  position?: string;
}[] = [
  {
    src: "/pirate/00-hero-framed.jpg",
    position: "center 52%",
    alt: {
      el: "Ο Πειρατής στην αγκαλιά κοριτσιού σε χρυσό φως κήπου",
      en: "Pirate held by a girl in warm garden light",
      es: "Pirata en brazos de una niña con luz dorada de jardín",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043636/NK-site/listings/adoption/little-pirate-kitten/photo-1.jpg",
    alt: {
      el: "Ο μικροσκοπικός Πειρατής δίπλα στα μπολ του",
      en: "Tiny Pirate standing by his bowls",
      es: "El diminuto Pirata junto a sus platos",
    },
  },
  {
    src: "/pirate/02-vet.jpg",
    alt: {
      el: "Ο Πειρατής δίπλα σε ανοιχτό κονσέρβα φαγητού",
      en: "Pirate beside an open can of wet food",
      es: "Pirata junto a una lata abierta de comida",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043638/NK-site/listings/adoption/little-pirate-kitten/photo-3.jpg",
    alt: {
      el: "Ο Πειρατής μικρός, με το ένα μάτι βαριά φλεγμονώδες",
      en: "Tiny Pirate, one eye badly inflamed",
      es: "El pequeño Pirata, con un ojo muy inflamado",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043639/NK-site/listings/adoption/little-pirate-kitten/photo-4.jpg",
    alt: {
      el: "Ο μικρός Πειρατής κοιτάζει πάνω, αυτιά όρθια",
      en: "Little Pirate looking up, ears up",
      es: "El pequeño Pirata mira hacia arriba, orejas alzadas",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043642/NK-site/listings/adoption/little-pirate-kitten/tnhptdf9accpdeqnjtjd.jpg",
    alt: {
      el: "Ο Πειρατής στη στέγη ενός μικρού σπιτιού στην αυλή",
      en: "Pirate on a little roof in the yard",
      es: "Pirata en el tejado de una casita en el patio",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043637/NK-site/listings/adoption/little-pirate-kitten/photo-2.jpg",
    alt: {
      el: "Ο Πειρατής δίπλα σε κορίτσια που ζωγραφίζουν",
      en: "Pirate sitting beside girls who are drawing",
      es: "Pirata junto a niñas que están dibujando",
    },
  },
  {
    src: "/pirate/06-portrait.jpg",
    alt: {
      el: "Πορτρέτο του Πειρατή στην αγκαλιά",
      en: "Portrait of Pirate held in someone's arms",
      es: "Retrato de Pirata en brazos",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043640/NK-site/listings/adoption/little-pirate-kitten/glsvfww40isu4o3flakh.jpg",
    alt: {
      el: "Ο Πειρατής χασμουριέται ξαπλωμένος στο τραπέζι",
      en: "Pirate yawning, stretched on a table",
      es: "Pirata bostezando, estirado en una mesa",
    },
  },
  {
    src: "https://res.cloudinary.com/a3d6rjaj/image/upload/v1787043646/NK-site/listings/adoption/little-pirate-kitten/update-2026-07-27-4.jpg",
    alt: {
      el: "Ο Πειρατής παίζει στο κάθισμα αυτοκινήτου",
      en: "Pirate playing on a car seat",
      es: "Pirata jugando en el asiento del coche",
    },
  },
  {
    src: "https://res.cloudinary.com/dn513dy1y/image/upload/v1796122625/NK-site/listings/adoption/little-pirate-kitten/pe4xyomeaewyphjg8svj.jpg",
    alt: {
      el: "Ο Πειρατής απλώνει το πόδι σε ριγέ σχοινί",
      en: "Pirate reaching for a striped rope on a seat",
      es: "Pirata alarga la pata hacia una cuerda a rayas",
    },
  },
  {
    src: "https://res.cloudinary.com/dn513dy1y/image/upload/v1796122628/NK-site/listings/adoption/little-pirate-kitten/em4d2f5jkml8f2h7k3w9.jpg",
    alt: {
      el: "Ο Πειρατής ξαπλωμένος σε ξύλινο τραπέζι",
      en: "Pirate stretched out on a wooden table",
      es: "Pirata estirado en una mesa de madera",
    },
  },
  {
    src: "https://res.cloudinary.com/dn513dy1y/image/upload/v1796122624/NK-site/listings/adoption/little-pirate-kitten/d6gcjvp2r2iyciphyi7p.jpg",
    alt: {
      el: "Ένα κορίτσι αγκαλιάζει τον νυσταγμένο Πειρατή",
      en: "A girl hugging a sleepy Pirate",
      es: "Una niña abraza al Pirata dormido",
    },
  },
  {
    src: "https://res.cloudinary.com/dn513dy1y/image/upload/v1796122627/NK-site/listings/adoption/little-pirate-kitten/qxf9tzkyciamj3wu5j8h.jpg",
    alt: {
      el: "Ένα κορίτσι κρατάει τον Πειρατή στην αγκαλιά",
      en: "A girl holding Pirate",
      es: "Una niña sostiene a Pirata en brazos",
    },
  },
  {
    src: "https://res.cloudinary.com/dn513dy1y/image/upload/v1796122492/NK-site/listings/adoption/little-pirate-kitten/gspowrvoauibtykdr6ey.jpg",
    alt: {
      el: "Ο Πειρατής ξαπλωμένος σε ψάθινη καρέκλα",
      en: "Pirate lying on a woven chair",
      es: "Pirata tumbado en una silla de mimbre",
    },
  },
  {
    src: "/pirate/08-glow.jpg",
    position: "center 42%",
    alt: {
      el: "Ο Πειρατής στο σκοτάδι, φωτισμένος από ζεστό φως",
      en: "Pirate lit by a warm glow in the dark",
      es: "Pirata iluminado por un resplandor cálido en la oscuridad",
    },
  },
];

export const copy = {
  el: {
    htmlLang: "el",
    metaTitle: "Πειρατής — κοκκινόξανθο γατάκι ψάχνει σπίτι",
    metaDescription:
      "Ο Πειρατής, κοκκινόξανθο γατάκι 7 μηνών στη Νέα Καλλικράτεια. Το ένα μάτι δεν βλέπει. Εμβολιασμένος, με βιβλιάριο. Ψάχνει σπίτι. +380681003771",
    metaKeywords: [
      "υιοθεσία γάτας",
      "γατάκι",
      "Νέα Καλλικράτεια",
      "Χαλκιδική",
      "Πειρατής",
      "cat adoption Greece",
    ],
    brand: "Πειρατής",
    langLabel: "Γλώσσα",
    navStory: "Ιστορία",
    navHome: "Σπίτι",
    navShare: "Share",
    place: "Νέα Καλλικράτεια · Χαλκιδική · Ελλάδα",
    kicker: "Little Pirate",
    title: "Πειρατής",
    lead: "Ίσως είσαι εσύ.",
    reelLines: [
      "Με την κόρη μου. Κάτω από αυτοκίνητο. Ζέστη.",
      "400 γραμμάρια.",
      "Τον πήγαμε να φύγει ήρεμα.",
      "Δεν ήταν έτοιμος.",
      "Το ένα μάτι βαριά φλεγμονή.",
      "Κρατιέται.",
      "Με αυτό το μάτι δεν θα ξαναδεί.",
      "Τα πάει καλά με παιδιά, σκύλους και γάτες.",
      "Ξέρει την άμμο. Τρυφερός.",
      "Εμβόλιο και βιβλιάριο έτοιμα.",
      "Παίζει. Ένα μάτι φτάνει.",
      "Γεμάτος ζωή.",
      "Επτά μηνών. Δύο κιλά.",
    ],
    reelPunch: [
      "Δεν έχει το ένα μάτι,",
      "και μάλλον έχει ξοδέψει τις μισές από τις 9 ζωές του —",
      "αλλά του χρειάζεται μόνο",
      "μία αγαπημένη οικογένεια.",
    ],
    reelClose: ["Ίσως είσαι εσύ.", "Νέα Καλλικράτεια. Γράψε."],

    aside:
      "Κοκκινόξανθος, 7 μηνών, 2 κιλά, ένα μάτι. Νέα Καλλικράτεια. Αν σου μιλάει — γράψε.",
    call: "Κάλεσε",
    contactBtn: "Επικοινωνία",
    write: "Γράψε στον Πειρατή",
    donate: "Δωρεά",
    donateHint: "send.monobank.ua",
    listing: "Ιστότοπος",
    photoAlt:
      "Το κοκκινόξανθο γατάκι Πειρατής δίπλα σε κορίτσι μπροστά σε λαχανί τοίχο",
    facts: [
      { k: "Ηλικία", v: "7 μηνών" },
      { k: "Βάρος", v: "2 κιλά" },
      { k: "Χρώμα", v: "κοκκινόξανθο" },
      { k: "Φύλο", v: "αρσενικό" },
    ],
    storyEyebrow: "Πώς έγινε Πειρατής",
    storyTitle: "Τον βρήκαμε στη ζέστη. Τον πήγαμε να φύγει. Δεν ήταν έτοιμος.",
    storyIntro:
      "Εγώ και η κόρη μου τον βρήκαμε κάτω από αυτοκίνητο στη Νέα Καλλικράτεια, μέσα στη ζέστη: μικροσκοπικό, εξαντλημένο, με το ένα μάτι βαριά φλεγμονώδες. Φαινόταν τόσο άσχημα που τον πήγαμε στον κτηνίατρο για έναν ανώδυνο θάνατο. Δεν ήταν έτοιμος γι’ αυτό.",
    chapters: [
      {
        date: "Η αρχή",
        title: "400 γραμμάρια κάτω από αυτοκίνητο",
        body: "Ήταν περίπου δύο μηνών και ζύγιζε γύρω στα 400 γραμμάρια. Η φλεγμονή είχε κλείσει το ένα μάτι. Τον μαζέψαμε μαζί με την κόρη μου και φύγαμε κατευθείαν για τον κτηνίατρο — πιστεύοντας ότι αυτό που μπορούσαμε να του προσφέρουμε ήταν μια ήρεμη έξοδος.",
      },
      {
        date: "Στον κτηνίατρο",
        title: "Ήρθε για να φύγει — και έμεινε",
        body: "Πήγαμε για ευθανασία. Του έδωσαν φαγητό όσο περιμέναμε. Έφαγε με τέτοια όρεξη που έγινε ξεκάθαρο: δεν ήταν έτοιμος να φύγει. Έτσι άρχισε να ζει.",
      },
      {
        date: "29 Νοεμβρίου 2026",
        title: "Πίσω από την καραντίνα",
        body: "Στο καταφύγιο ξέσπασε γρίπη των γατών. Τον πήραμε πίσω επειγόντως. Ξανά θεραπεία: γρίπη, ακάρεα αυτιών και σκουλήκια. Είναι μαχητής και ακόμα περιμένει ένα σπίτι όπου θα είναι ασφαλής.",
      },
    ],
    quote: "Ίσως είσαι εσύ.",
    nowEyebrow: "Τώρα",
    nowTitle: "Το υπόλοιπο είναι δικό σου.",
    nowBody:
      "Τρυφερός, παιχνιδιάρης, εμπιστευτικός, ξέρει την άμμο. Στην αγγελία είναι έτοιμος για υιοθεσία, εμβολιασμένος και συμβατός με παιδιά, σκύλους και γάτες. Η τελευταία ενημέρωση είναι ειλικρινής: μετά την καραντίνα η θεραπεία συνεχίζεται. Αν μπορείς να τον πάρεις — κάλεσε ή γράψε. Αν όχι, στείλε αυτή τη σελίδα. Μερικές φορές έτσι βρίσκεται το σπίτι.",
    traits: [
      "Εμβολιασμένος, με βιβλιάριο",
      "Οικόσιτος κοντότριχος",
      "Τα πάει καλά με παιδιά, σκύλους και γάτες",
      "Ξέρει την άμμο",
      "Η θεραπεία μετά την καραντίνα συνεχίζεται — σε 2 εβδομάδες θα είναι έτοιμος για υιοθεσία",
    ],
    contactEyebrow: "Χωρίς μεγάλα λόγια",
    contactTitle: "Αν ναι — ήδη περιμένει.",
    contactBody:
      "Ο Πειρατής είναι στη Νέα Καλλικράτεια, Χαλκιδική. Απαντά η Natasha — το ίδιο τηλέφωνο και το ίδιο email με την αγγελία. Βοηθάμε με τη μεταφορά οπουδήποτε.",
    shareEyebrow: "Ας τον δουν",
    shareTitle: "Κείμενο έτοιμο να σταλεί",
    shareHint: "Αντίγραψέ το και δημοσίευσέ το όπου θες. Ο σύνδεσμος της αγγελίας είναι μέσα.",
    copied: "Αντιγράφηκε",
    copy: "Αντιγραφή κειμένου",
    shareNative: "Κοινοποίηση",
    copyLink: "Αντιγραφή συνδέσμου",
    linkCopied: "Ο σύνδεσμος αντιγράφηκε",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    listingUrl: urlForLang("el"),
    footer: "Πειρατής · Νέα Καλλικράτεια · ψάχνει σπίτι",
    shareText: `Ο Πειρατής ψάχνει σπίτι. Κοκκινόξανθο γατάκι, 7 μηνών, 2 κιλά, Νέα Καλλικράτεια, Χαλκιδική. Τον βρήκαμε με την κόρη μου κάτω από αυτοκίνητο στη ζέστη και τον πήγαμε στον κτηνίατρο για ανώδυνο θάνατο — αλλά δεν ήταν έτοιμος. Είναι εμβολιασμένος και έχει βιβλιάριο υγείας. Μετά από καραντίνα γρίπης στο καταφύγιο τον θεραπεύουν ξανά για γρίπη γάτας, ακάρεα αυτιών και σκουλήκια. Δεν έχει το ένα μάτι, και μάλλον έχει ξοδέψει τις μισές από τις 9 ζωές του — αλλά του χρειάζεται μόνο μία αγαπημένη οικογένεια.

Κάλεσε: +353 85 270 96 05 / +380 68 100 37 71
Email: nataliakireewa@gmail.com
Δωρεά: ${DONATE_URL}
Ιστότοπος: ${urlForLang("el")}`,
  },
  en: {
    htmlLang: "en",
    metaTitle: "Little Pirate — a ginger kitten needs a home",
    metaDescription:
      "Little Pirate, a 7-month ginger kitten in Nea Kallikratia. One eye no longer sees. Vaccinated, pet passport. Looking for a home. +380681003771",
    metaKeywords: [
      "cat adoption",
      "kitten for adoption",
      "Nea Kallikratia",
      "Halkidiki",
      "ginger kitten",
      "adopt a cat Greece",
      "Little Pirate",
    ],
    brand: "Pirate",
    langLabel: "Language",
    navStory: "Story",
    navHome: "Home",
    navShare: "Share",
    place: "Nea Kallikratia · Halkidiki · Greece",
    kicker: "Πειρατής",
    title: "Little Pirate",
    lead: "Maybe it's you.",
    reelLines: [
      "With my daughter. Under a car. Heat.",
      "400 grams.",
      "We took him to let him go gently.",
      "He wasn't ready.",
      "One eye badly inflamed.",
      "Holding on.",
      "That eye will not see again.",
      "Fine with children, dogs, and cats.",
      "Litter trained. Affectionate.",
      "Vaccinated, pet passport done.",
      "He plays. One eye is enough.",
      "Full of life.",
      "Seven months. Two kilos.",
    ],
    reelPunch: [
      "He doesn't have one eye,",
      "and has probably used up half of his 9 lives —",
      "but he just needs",
      "one loving family.",
    ],
    reelClose: ["Maybe it's you.", "Nea Kallikratia. Write."],

    aside:
      "Ginger, 7 months, 2 kg, one eye. Nea Kallikratia. If that lands — write.",
    call: "Call",
    contactBtn: "Contact",
    write: "Write to Pirate",
    donate: "Donate",
    donateHint: "send.monobank.ua",
    listing: "Website",
    photoAlt:
      "Ginger kitten Little Pirate sitting beside a young girl against a lime-green wall",
    facts: [
      { k: "Age", v: "7 months" },
      { k: "Weight", v: "2 kg" },
      { k: "Color", v: "ginger" },
      { k: "Sex", v: "male" },
    ],
    storyEyebrow: "How he became Pirate",
    storyTitle: "We found him in the heat. We took him to let go. He wasn't ready.",
    storyIntro:
      "My daughter and I found him under a car in Nea Kallikratia, in the heat: tiny, exhausted, one eye badly infected. He looked so bad that we took him to the vet for a painless death. He wasn't ready for that.",
    chapters: [
      {
        date: "The beginning",
        title: "400 grams under a car",
        body: "He was about two months old and weighed around 400 grams. Inflammation had closed one eye. My daughter and I picked him up and went straight to the vet — believing the kindest thing we could offer was a quiet way out.",
      },
      {
        date: "At the vet",
        title: "Brought to leave — and he stayed",
        body: "We came for euthanasia. They offered him food while we waited. He ate with such appetite that it became clear: he was not ready to go. That is how he began to live.",
      },
      {
        date: "29 November 2026",
        title: "Brought back from quarantine",
        body: "Cat flu broke out at the shelter. We took him back urgently. He needed treatment again: cat flu, ear mites, and worms. He is a fighter, and he still needs a home where he can feel safe.",
      },
    ],
    quote: "Maybe it's you.",
    nowEyebrow: "Right now",
    nowTitle: "The rest is yours.",
    nowBody:
      "Affectionate, playful, trusting, and litter trained. His listing marks him ready for a home, vaccinated, and fine with children, dogs, and cats. The latest update is honest: after quarantine, treatment is still underway. If you can take him, call or write. If you cannot, send this page on. Sometimes that is how a home is found.",
    traits: [
      "Vaccinated, with a pet passport",
      "Domestic shorthair",
      "Fine with children, dogs, and cats",
      "Litter trained",
      "Still in treatment after quarantine — in 2 weeks will be ready for rehoming",
    ],
    contactEyebrow: "No big speech",
    contactTitle: "If it is, he's already waiting.",
    contactBody:
      "Little Pirate is in Nea Kallikratia, Halkidiki. Natasha answers — the same phone and email as on the listing. We can help with transport anywhere.",
    shareEyebrow: "Let people see him",
    shareTitle: "A note you can post as it is",
    shareHint: "Copy it anywhere. The listing link is already inside.",
    copied: "Copied",
    copy: "Copy text",
    shareNative: "Share",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    listingUrl: urlForLang("en"),
    footer: "Little Pirate · Nea Kallikratia · looking for a home",
    shareText: `Little Pirate needs a home. Ginger kitten, 7 months, 2 kg, in Nea Kallikratia, Halkidiki. My daughter and I found him under a car in the heat and took him to the vet for a painless death — but he wasn't ready. He is vaccinated and has a pet passport. After a shelter flu quarantine he is being treated again for cat flu, ear mites and worms. He doesn't have one eye, and has probably used up half of his 9 lives — but he just needs one loving family.

Call: +353 85 270 96 05 / +380 68 100 37 71
Email: nataliakireewa@gmail.com
Donate: ${DONATE_URL}
Website: ${urlForLang("en")}`,
  },
  es: {
    htmlLang: "es",
    metaTitle: "Pequeño Pirata — un gatito pelirrojo busca hogar",
    metaDescription:
      "Pequeño Pirata, gatito pelirrojo de 7 meses en Nea Kallikratia. Un ojo ya no ve. Vacunado, con pasaporte. Busca hogar. +380681003771",
    metaKeywords: [
      "adopción de gatos",
      "gatito en adopción",
      "Nea Kallikratia",
      "Halkidiki",
      "gatito pelirrojo",
      "adoptar gato Grecia",
      "Pequeño Pirata",
    ],
    brand: "Pirata",
    langLabel: "Idioma",
    navStory: "Historia",
    navHome: "Hogar",
    navShare: "Share",
    place: "Nea Kallikratia · Halkidiki · Grecia",
    kicker: "Little Pirate",
    title: "Pequeño Pirata",
    lead: "Quizá eres tú.",
    reelLines: [
      "Con mi hija. Bajo un coche. Calor.",
      "400 gramos.",
      "Lo llevamos para dejarlo ir en paz.",
      "No estaba listo.",
      "Un ojo muy inflamado.",
      "Aguanta.",
      "Ese ojo no volverá a ver.",
      "Se lleva bien con niños, perros y gatos.",
      "Usa el arenero. Cariñoso.",
      "Vacunado, con pasaporte listo.",
      "Juega. Con un ojo le basta.",
      "Lleno de vida.",
      "Siete meses. Dos kilos.",
    ],
    reelPunch: [
      "No tiene un ojo,",
      "y probablemente ha gastado la mitad de sus 9 vidas —",
      "pero solo necesita",
      "una familia que lo quiera.",
    ],
    reelClose: ["Quizá eres tú.", "Nea Kallikratia. Escribe."],

    aside:
      "Pelirrojo, 7 meses, 2 kg, un ojo. Nea Kallikratia. Si te llega — escribe.",
    call: "Llamar",
    contactBtn: "Contacto",
    write: "Escribir a Pirata",
    donate: "Donar",
    donateHint: "send.monobank.ua",
    listing: "Web",
    photoAlt:
      "El gatito pelirrojo Pirata junto a una niña frente a una pared verde lima",
    facts: [
      { k: "Edad", v: "7 meses" },
      { k: "Peso", v: "2 kg" },
      { k: "Color", v: "pelirrojo" },
      { k: "Sexo", v: "macho" },
    ],
    storyEyebrow: "Cómo se convirtió en Pirata",
    storyTitle: "Lo encontramos en el calor. Lo llevamos para dejarlo ir. No estaba listo.",
    storyIntro:
      "Mi hija y yo lo encontramos bajo un coche en Nea Kallikratia, con mucho calor: diminuto, agotado, con un ojo gravemente infectado. Estaba tan mal que lo llevamos al veterinario para una muerte sin dolor. No estaba listo para eso.",
    chapters: [
      {
        date: "El comienzo",
        title: "400 gramos bajo un coche",
        body: "Tenía unos dos meses y pesaba alrededor de 400 gramos. La inflamación le había cerrado un ojo. Lo recogimos con mi hija y fuimos directo al veterinario — creyendo que lo más bondadoso que podíamos ofrecerle era una salida en paz.",
      },
      {
        date: "En el veterinario",
        title: "Llegó para irse — y se quedó",
        body: "Fuimos por eutanasia. Le dieron comida mientras esperábamos. Comió con tantas ganas que quedó claro: no estaba listo para irse. Así empezó a vivir.",
      },
      {
        date: "29 de noviembre de 2026",
        title: "De vuelta de la cuarentena",
        body: "Hubo un brote de gripe felina en el refugio. Lo trajimos de vuelta con urgencia. Otra vez tratamiento: gripe felina, ácaros de oído y gusanos. Es un luchador y todavía espera un hogar donde sentirse seguro.",
      },
    ],
    quote: "Quizá eres tú.",
    nowEyebrow: "Ahora",
    nowTitle: "El resto es tuyo.",
    nowBody:
      "Cariñoso, juguetón, confiado y usa el arenero. En el anuncio figura listo para adopción, vacunado y compatible con niños, perros y gatos. La última actualización es honesta: tras la cuarentena, el tratamiento sigue. Si puedes llevarlo, llama o escribe. Si no, comparte esta página. A veces así se encuentra un hogar.",
    traits: [
      "Vacunado, con pasaporte",
      "Doméstico de pelo corto",
      "Se lleva bien con niños, perros y gatos",
      "Usa el arenero",
      "El tratamiento tras la cuarentena continúa — en 2 semanas estará listo para adopción",
    ],
    contactEyebrow: "Sin grandes discursos",
    contactTitle: "Si es así — ya espera.",
    contactBody:
      "Pirata está en Nea Kallikratia, Halkidiki. Responde Natasha — el mismo teléfono y el mismo email que en el anuncio. Ayudamos con el transporte a cualquier lugar.",
    shareEyebrow: "Que lo vean",
    shareTitle: "Texto listo para enviar",
    shareHint: "Cópialo y publícalo donde quieras. El enlace del anuncio ya va dentro.",
    copied: "Copiado",
    copy: "Copiar texto",
    shareNative: "Compartir",
    copyLink: "Copiar enlace",
    linkCopied: "Enlace copiado",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    listingUrl: urlForLang("es"),
    footer: "Pirata · Nea Kallikratia · busca hogar",
    shareText: `Pequeño Pirata busca hogar. Gatito pelirrojo, 7 meses, 2 kg, en Nea Kallikratia, Halkidiki. Lo encontramos con mi hija bajo un coche en el calor y lo llevamos al veterinario para una muerte sin dolor — pero no estaba listo. Está vacunado y tiene pasaporte. Tras una cuarentena por gripe en el refugio lo tratan otra vez por gripe felina, ácaros de oído y gusanos. No tiene un ojo, y probablemente ha gastado la mitad de sus 9 vidas — pero solo necesita una familia que lo quiera.

Llamar: +353 85 270 96 05 / +380 68 100 37 71
Email: nataliakireewa@gmail.com
Donar: ${DONATE_URL}
Web: ${urlForLang("es")}`,
  },
} as const;
