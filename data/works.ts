export interface VerseExcerpt {
  malayalam: string;
  transliteration: string;
  english: string;
  context: string;
}

export interface LiteraryWork {
  slug: string;
  title: string;
  malayalamTitle: string;
  category: "Major Epic" | "Devotional Hymn" | "Attributed Work";
  metre: string;
  sourceTradition: string;
  summary: string;
  significance: string;
  keyThemes: string[];
  excerpt?: VerseExcerpt;
}

export const MAJOR_WORKS: LiteraryWork[] = [
  {
    slug: "adhyathma-ramayanam",
    title: "Adhyathma Ramayanam Kilippattu",
    malayalamTitle: "അദ്ധ്യാത്മരാമായണം കിളിപ്പാട്ട്",
    category: "Major Epic",
    metre: "Keka, Kakali & Kalakanchi (Kilippattu)",
    sourceTradition: "Adapted from the Sanskrit Adhyatma Ramayana",
    summary:
      "Ezhuthachan's most celebrated work retells the story of Rama across six cantos (Kandas)—from Balakanda to Yuddhakanda—through the voice of a sacred parrot. Unlike Valmiki's heroic epic, the Adhyatma tradition presents Rama openly as the supreme divine reality who walks on earth to restore dharma and teach liberation.",
    significance:
      "For nearly five centuries, Adhyathma Ramayanam Kilippattu has been the spiritual and linguistic heartbeat of Kerala. Read aloud during the rainy month of Karkidakam (July–August), it unified the Malayalam language across regional dialects and brought Sanskrit philosophy into everyday homes.",
    keyThemes: [
      "Devotion (Bhakti) as a path open to all",
      "Rama as both ideal human and cosmic consciousness",
      "Ethical duty, detachment, and grace",
    ],
    excerpt: {
      malayalam:
        "ശ്രീരാമനാമം പാടി വന്ന പൈങ്കിളിപ്പെണ്ണേ!\nശ്രീരാമചരിതം നീ ചൊല്ലിടൂ മടിയാതെ.",
      transliteration:
        "Srīrāma-nāmam pāṭi vanna paiṅkiḷip-peṇṇē!\nSrīrāma-caritam nī colliṭū maṭiyātē.",
      english:
        "O gentle green parrot who has come singing the name of Sri Rama—\ntell us the sacred story of Rama without hesitation.",
      context:
        "Opening invocation of the Kilippattu frame, where the poet invites the parrot to narrate the epic.",
    },
  },
  {
    slug: "srimahabharatam",
    title: "Srimahabharatam Kilippattu",
    malayalamTitle: "ശ്രീമഹാഭാരതം കിളിപ്പാട്ട്",
    category: "Major Epic",
    metre: "Kilippattu (Keka & Kakali metres)",
    sourceTradition: "Condensed & reimagined from Vyasa's Mahabharata",
    summary:
      "A monumental condensation of the eighteen-parva Mahabharata into vivid, fast-moving Malayalam verse. Rather than translating Vyasa's hundred thousand couplets word for word, Ezhuthachan distills the moral tension, political tragedy, and human frailty of the Kurukshetra conflict.",
    significance:
      "Many literary critics consider Srimahabharatam Ezhuthachan's finest poetic achievement. Where Adhyathma Ramayanam leans toward serene devotion, the Mahabharatam showcases his mastery of dramatic pace, psychological insight, and tragic grandeur.",
    keyThemes: [
      "The moral ambiguity of war and kingship",
      "Dharma under unbearable personal trial",
      "The Gita's synthesis of action and detachment",
    ],
    excerpt: {
      malayalam:
        "നാരായണായ നമ എന്നു കീർത്തിച്ചുടൻ\nനാരദാദി മുനികളും വന്ദിച്ചു നിന്നു.",
      transliteration:
        "Nārāyaṇāya nama ennu kīrtticcuṭan\nNāradādi munikaḷum vandiccu ninnu.",
      english:
        "Chanting 'Salutations to Narayana,' the sages led by Narada\nstood in reverence as the cosmic narrative unfolded.",
      context:
        "Reflects Ezhuthachan's seamless weaving of Sanskrit devotional cadence into natural Malayalam syntax.",
    },
  },
  {
    slug: "harinama-keerthanam",
    title: "Harinama Keerthanam",
    malayalamTitle: "ഹരിനാമകീർത്തനം",
    category: "Devotional Hymn",
    metre: "Alphabetical Acrostic Hymn (67 stanzas)",
    sourceTradition: "Original Malayalam philosophical composition",
    summary:
      "A compact, luminous devotional poem structured around the letters of the Malayalam alphabet. Across sixty-seven stanzas, Ezhuthachan meditates on non-dual Advaita Vedanta—teaching that the divine is not confined to distant heavens or rituals, but shines as the witnessing consciousness within every being.",
    significance:
      "Harinama Keerthanam is one of the clearest expressions of Advaita philosophy in any Indian vernacular language. Its opening stanza ('Omkara-porul...') is memorized by generations of readers as both a prayer and a primer on non-dual thought.",
    keyThemes: [
      "Advaita Vedanta (non-duality of self and cosmos)",
      "The futility of pride and caste arrogance",
      "Surrender through remembrance of the Divine Name",
    ],
    excerpt: {
      malayalam:
        "ഓങ്കാരപ്പൊരുളായ് നിന്നൊളിക്കും പൊരുളേ\nനിൻ തിരുവടികൾക്കെന്നുമേ നമസ്കാരം.",
      transliteration:
        "Ōṅkārap-poruḷāy ninnoḷikkum poruḷē\nnin tiruvaṭikaḷkk-ennumē namaskāram.",
      english:
        "O hidden Reality that abides as the essence of the sacred syllable Om,\neternal salutations at Your feet.",
      context:
        "From the opening meditation of Harinama Keerthanam, uniting sound, meaning, and consciousness.",
    },
  },
  {
    slug: "chintaratnam",
    title: "Chintaratnam",
    malayalamTitle: "ചിന്താരത്നം",
    category: "Devotional Hymn",
    metre: "Philosophical verse dialogue",
    sourceTradition: "Original Vedantic treatise in Malayalam",
    summary:
      "Translated as 'The Jewel of Contemplation,' Chintaratnam is a concise, piercing inquiry into the nature of the mind, illusion (maya), and liberation. Written as an intimate instruction to a seeker, it strips away external ritualism in favor of direct self-knowledge.",
    significance:
      "Demonstrates Ezhuthachan's stature not only as an epic storyteller, but as a rigorous philosopher capable of expressing subtle Upanishadic concepts in plain Malayalam.",
    keyThemes: [
      "Self-inquiry (Atma-vichara)",
      "Transience of worldly attachment",
      "Inner stillness over outward display",
    ],
  },
  {
    slug: "devimahatmyam",
    title: "Devimahatmyam",
    malayalamTitle: "ദേവീമാഹാത്മ്യം",
    category: "Attributed Work",
    metre: "Kilippattu",
    sourceTradition: "Markandeya Purana",
    summary:
      "A Malayalam retelling of the glory of the Divine Mother (Devi) and her triumph over cosmic forces of chaos. While long associated with Ezhuthachan's name, modern textual scholars debate whether it was composed by Ezhuthachan himself or by a close disciple in his lineage.",
    significance:
      "Illustrates the immense cultural authority of the Kilippattu school: later poets frequently wrote in Ezhuthachan's signature metre and style.",
    keyThemes: [
      "Shakti as cosmic energy and compassion",
      "Victory of clarity over delusion",
    ],
  },
  {
    slug: "uttararamayanam",
    title: "Uttara Ramayanam Kilippattu",
    malayalamTitle: "ഉത്തരരാമായണം കിളിപ്പാട്ട്",
    category: "Attributed Work",
    metre: "Kilippattu",
    sourceTradition: "Valmiki Ramayana (Uttara Kanda)",
    summary:
      "Covers the final chapter of the Rama story—including the reign of Ayodhya, Sita's exile, and the birth of Lava and Kusha. Scholarly consensus generally attributes this work to one of Ezhuthachan's immediate disciples or a slightly later poet following his template.",
    significance:
      "Completed the narrative arc of the Malayalam Ramayana for household recitation.",
    keyThemes: [
      "Duty versus personal grief",
      "Legacy and renunciation",
    ],
  },
];
