export interface LegacyPillar {
  title: string;
  malayalamTerm: string;
  transliteration: string;
  description: string;
  impact: string;
}

export interface GlossaryEntry {
  term: string;
  malayalam?: string;
  definition: string;
}

export const LEGACY_PILLARS: LegacyPillar[] = [
  {
    title: "The Arya-ezhuthu Script",
    malayalamTerm: "ആര്യെഴുത്ത്",
    transliteration: "Ārya-eḻuttu",
    description:
      "Before the sixteenth century, Kerala relied primarily on Vatteluttu and Kolezhuthu—angular scripts suited to Tamil-Malayalam phonology but unable to represent aspirated Sanskrit consonants. Ezhuthachan championed the expanded Grantha-derived Arya-ezhuthu script.",
    impact:
      "By adopting a 51-letter phonetic system capable of writing both native Dravidian words and Sanskrit vocabulary accurately, he laid the direct foundation for the modern Malayalam alphabet used today.",
  },
  {
    title: "Democratizing Sacred Knowledge",
    malayalamTerm: "ഭക്തിപ്രസ്ഥാനം",
    transliteration: "Bhakti Prasthānam",
    description:
      "In sixteenth-century Kerala, Sanskrit epics and Vedanta were largely restricted to temple elites. Ezhuthachan translated not just words, but cultural access—giving ordinary families a literature they could read, memorize, and chant.",
    impact:
      "His works catalyzed Kerala's Bhakti renaissance, demonstrating that profound philosophy could live in the everyday speech of farmers, artisans, and households.",
  },
  {
    title: "The Kilippattu Tradition",
    malayalamTerm: "കിളിപ്പാട്ട്",
    transliteration: "Kiḷippāṭṭu",
    description:
      "Using Dravidian metres such as Keka, Kakali, and Kalakanchi, Ezhuthachan framed his epics as songs recited by a parrot. This rhythmic structure made long narratives memorable without written copies.",
    impact:
      "Later masters—from Kunchan Nambiar to Vallathol Narayana Menon—acknowledged Ezhuthachan as the architect of modern Malayalam poetic diction.",
  },
  {
    title: "Vidyarambham & Living Heritage",
    malayalamTerm: "വിദ്യാരംഭം",
    transliteration: "Vidyārambham",
    description:
      "Every autumn during Vijayadashami, thousands of children gather at Thunchan Parambu in Tirur for Vidyarambham—the ceremonial initiation into writing, where elders guide a child's finger in raw rice to trace 'Hari Sri Ganapataye Namah.'",
    impact:
      "Thunchan Parambu and Chittoor Gurumadom remain living centers of Malayalam letters, literary festivals, and manuscript preservation.",
  },
];

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: "Kilippattu",
    malayalam: "കിളിപ്പാട്ട്",
    definition:
      "Literally 'parrot song.' A poetic genre popularized by Ezhuthachan in which the poet invokes a parrot to narrate a sacred or philosophical story in musical Dravidian metres.",
  },
  {
    term: "Manipravalam",
    malayalam: "മണിപ്രവാളം",
    definition:
      "Literally 'ruby and coral.' A medieval literary style in Kerala that blended Sanskrit vocabulary with Malayalam grammar, often used in courtly and erotic poetry.",
  },
  {
    term: "Pattu",
    malayalam: "പാട്ട്",
    definition:
      "An older indigenous Malayalam poetic tradition rooted in Dravidian metres and minimal Sanskrit borrowing, exemplified by works like Ramacharitam.",
  },
  {
    term: "Vatteluttu",
    malayalam: "വട്ടെഴുത്ത്",
    definition:
      "Literally 'rounded script.' An ancient South Indian alphabet used in Kerala before Arya-ezhuthu became the standard literary script.",
  },
  {
    term: "Narayam",
    malayalam: "നാരായം",
    definition:
      "A pointed iron stylus used to incise letters onto treated palm leaves (olayila) before lampblack was rubbed into the grooves to make the script legible.",
  },
  {
    term: "Karkidakam",
    malayalam: "കർക്കടകം",
    definition:
      "The final month of the Malayalam calendar (mid-July to mid-August), coinciding with heavy monsoon rains, traditionally observed as Ramayana Masam when families recite Ezhuthachan's Adhyathma Ramayanam.",
  },
  {
    term: "Advaita Vedanta",
    malayalam: "അദ്വൈത വേദാന്തം",
    definition:
      "The non-dual philosophical tradition of Hindu thought teaching that the individual self (Atman) and ultimate reality (Brahman) are fundamentally one.",
  },
];
