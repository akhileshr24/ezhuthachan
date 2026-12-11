export interface TimelineEvent {
  era: string;
  title: string;
  location: string;
  summary: string;
  historicalNote: string;
}

export interface BiographyChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export const KEY_FACTS = [
  { label: "Full Name", value: "Thunchathu Ramanujan Ezhuthachan" },
  { label: "Era", value: "c. 16th Century CE (c. 1495 – c. 1575)" },
  { label: "Birthplace", value: "Trikkandiyur (Thunchan Parambu), Tirur, Kerala" },
  { label: "Final Seat", value: "Chittoor Gurumadom, Palakkad" },
  { label: "Known As", value: "Father of Modern Malayalam Literature" },
  { label: "Signature Form", value: "Kilippattu (Parrot-Song Metre)" },
];

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: "origins",
    number: "I",
    title: "Birth & Early Years in Trikkandiyur",
    subtitle: "The soil of Tirur and the making of a scholar",
    paragraphs: [
      "Thunchathu Ramanujan Ezhuthachan was born in the village of Trikkandiyur near Tirur, in the Malappuram district of present-day Kerala. Today, his ancestral homestead is preserved as Thunchan Parambu—a quiet courtyard of red laterite and ancient trees that remains one of the most revered literary sites in South India.",
      "Historians generally place Ezhuthachan in the sixteenth century CE, though exact birth and death years are not recorded in contemporary palm-leaf chronicles. Literary evidence, linguistic shifts in his verse, and references in later works converge on a lifetime spanning roughly the late fifteenth to late sixteenth century—an era when Kerala was a mosaic of rival principalities, maritime spice ports, and flourishing temple academies.",
      "The honorific 'Ezhuthachan' literally means 'father of letters' or 'village schoolmaster.' Traditionally, members of his community taught basic literacy, arithmetic, and Sanskrit primers to children on sand-strewn floors (ezhuthupalli). Ramanujan's father, believed by tradition to be a scholar-teacher himself, gave the boy an early grounding in both Malayalam and Sanskrit.",
    ],
    callout: {
      label: "On Historical Evidence",
      text: "Like many pre-modern Indian poets, Ezhuthachan's biography blends documented literary history with enduring oral tradition (aithihyam). Where dates or anecdotes rest on tradition rather than epigraphic proof, scholars note them as such.",
    },
  },
  {
    id: "education-travels",
    number: "II",
    title: "Education, Travels & the Bhakti Awakening",
    subtitle: "Beyond Kerala's borders into a wider devotional world",
    paragraphs: [
      "At a time when higher Sanskrit learning—especially Vedic exegesis and Vedanta—was largely guarded as a hereditary privilege of upper-caste Namboodiri Brahmins, Ezhuthachan's non-Brahmin background placed social barriers in his path. According to long-standing Kerala tradition, he traveled beyond the Western Ghats into the Tamil and Telugu regions to study Sanskrit scriptures, grammar, and Advaita Vedanta without restriction.",
      "These journeys exposed him to the sweeping Bhakti movement that was transforming South Indian literature. In Tamil Nadu and Andhra, devotional poets had already begun retelling Sanskrit epics in the spoken tongues of ordinary people. Ezhuthachan absorbed both the philosophical rigor of non-dualism (Advaita) and the emotional immediacy of personal devotion (Bhakti).",
      "When he returned to Kerala, he brought back more than scholarship. He carried a conviction that spiritual wisdom and literary beauty belonged to every household, not merely to temple precincts or royal courts.",
    ],
  },
  {
    id: "literary-revolution",
    number: "III",
    title: "The Literary & Script Revolution",
    subtitle: "Uniting Malayalam speech with Sanskrit depth",
    paragraphs: [
      "Before Ezhuthachan, written literature in Kerala was split into two distant worlds. One was Pattu, rooted in native Dravidian rhythms and Tamil-influenced folk metres; the other was Manipravalam, an ornate courtly hybrid that wove heavy Sanskrit vocabulary into Malayalam grammar, often celebrating courtly romance.",
      "Ezhuthachan forged a third path. He drew upon the Sanskrit epics—the Ramayana, the Mahabharata, and the Bhagavata Purana—and retold them in a Malayalam that was simultaneously elevated and immediately intelligible. He did not merely translate; he reimagined, infusing every episode with moral clarity and devotional warmth.",
      "Equally enduring was his role in standardizing the modern Malayalam alphabet. To accurately write Sanskrit loanwords alongside native Malayalam sounds, he popularized the expanded Arya-ezhuthu script (derived from Grantha), helping replace the older, more ambiguous Vatteluttu script for literary prose and poetry. For centuries afterward, generations of Kerala children began their schooling by tracing his verses in the sand.",
    ],
  },
  {
    id: "kilippattu",
    number: "IV",
    title: "The Parrot's Voice: Why Kilippattu?",
    subtitle: "A masterstroke of narrative framing",
    paragraphs: [
      "Ezhuthachan's signature poetic device is the Kilippattu—literally 'parrot song.' In his major epics, the poet does not speak directly to the audience. Instead, he addresses a green parrot (sarika) and asks it to narrate the sacred stories.",
      "This framing served two purposes at once. First, it was an act of deep humility: in a hierarchical society where a non-Brahmin reciting sacred lore could invite hostility, placing the words in the beak of an innocent bird—traditionally sacred to Saraswati, goddess of learning—disarmed critics. Second, it created an intimate, musical cadence that made long philosophical narratives easy to chant aloud at dusk in village homes.",
    ],
  },
  {
    id: "chittoor-final-years",
    number: "V",
    title: "Chittoor Gurumadom & Final Years",
    subtitle: "The monastery on the banks of the Sokanasini",
    paragraphs: [
      "In the latter part of his life, Ezhuthachan settled in Chittoor, in the Palakkad region near the Tamil border, on the banks of the Sokanasini river (a tributary of the Bharathappuzha). There he established a monastery and teaching center known as the Chittoor Gurumadom.",
      "Surrounded by disciples—among them Karunakaran Ezhuthachan, Suryanarayanan, and Devan—he spent his final years composing devotional hymns, teaching Advaita philosophy, and copying manuscripts. Tradition holds that he attained samadhi at Chittoor, where his matham still preserves ancient palm-leaf manuscripts, an iron writing stylus (narayam), and a centuries-old tradition of evening Ramayana recitation.",
    ],
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    era: "c. Late 15th – Early 16th Century",
    title: "Birth at Trikkandiyur (Thunchan Parambu)",
    location: "Tirur, Malappuram",
    summary:
      "Born into a family of traditional village teachers (Ezhuthachans) in the kingdom of Vettathunad.",
    historicalNote:
      "Exact birth year is unrecorded; most literary historians place his birth between 1495 and 1525 CE.",
  },
  {
    era: "c. 1520s – 1530s",
    title: "Early Tutelage & Travels Across South India",
    location: "Kerala, Tamil Nadu & Andhra",
    summary:
      "Mastered Malayalam and Sanskrit primers locally before traveling eastward to study Vedanta, Sanskrit grammar, and Bhakti traditions.",
    historicalNote:
      "His works show deep familiarity with Tamil devotional poetry and Telugu/Sanskrit commentarial traditions.",
  },
  {
    era: "c. 1540s",
    title: "Composition of Adhyathma Ramayanam Kilippattu",
    location: "Kerala",
    summary:
      "Transformed the Sanskrit Adhyatma Ramayana into a luminous Malayalam epic using the parrot-song (Kilippattu) metre.",
    historicalNote:
      "Became the foundational text of Malayalam households, chanted daily during the monsoon month of Karkidakam.",
  },
  {
    era: "c. 1550s",
    title: "Standardization of Arya-ezhuthu Script",
    location: "Across Kerala",
    summary:
      "Popularized the Grantha-derived Malayalam alphabet capable of representing both native Dravidian and Sanskrit sounds.",
    historicalNote:
      "Enabled unified literary expression across regions previously divided by Vatteluttu and Kolezhuthu scripts.",
  },
  {
    era: "c. 1550s – 1560s",
    title: "Mahabharatam Kilippattu & Harinama Keerthanam",
    location: "Kerala / Palakkad",
    summary:
      "Composed his sweeping Malayalam Mahabharata and the deeply philosophical devotional hymn Harinama Keerthanam.",
    historicalNote:
      "Widely regarded as the peak of his poetic maturity, balancing epic drama with Advaita Vedanta.",
  },
  {
    era: "c. 1560s – 1575",
    title: "Founding of Chittoor Gurumadom & Samadhi",
    location: "Chittoor, Palakkad",
    summary:
      "Established a spiritual and literary ashram on the banks of the Sokanasini river, mentoring disciples until his passing.",
    historicalNote:
      "The Chittoor Gurumadom remains an active heritage site preserving palm-leaf manuscripts and his stylus.",
  },
];
