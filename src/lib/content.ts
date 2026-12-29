export const LETTER_KEY = "rosey-letter-v1";

export const LETTER = `Dear Merii Roseyy,

Kabhi socha nahi tha ki Class 6 mein mile do log, jo ek dusre ko rude samajhte the, Class 9 se itni saari baatein karne lagenge.

Time ke saath humne jokes share kiye, bakchodi ki, arguments kiye aur bahut saari memories banayi.

Ho sakta hai main har baar express na kar paun, lekin tumhari friendship mere liye genuinely special hai.

Thank you for being a part of so many memories.

I hope tumhari life hamesha happiness, success aur beautiful moments se bhari rahe.

Stay happy, keep smiling and never stop being yourself.

From,
Tumharii Snowyy ❄️`;

export type Chapter = {
  kicker: string;
  title: string;
  paragraphs: string[];
  letter?: boolean;
};

export const CHAPTERS: Chapter[] = [
  {
    kicker: "Chapter 1",
    title: "Two Strangers in Class 6",
    paragraphs: [
      "We first met in Class 6. Same classroom, same ordinary days — and almost no conversation between us.",
      "Not because there was nothing to say. Because each of us had already decided the other person was rude.",
      "Two strangers, one quiet misunderstanding, and a friendship that had not started yet.",
    ],
  },
  {
    kicker: "Chapter 2",
    title: "Finally, Class 9!",
    paragraphs: [
      "Our conversations properly began in Class 9.",
      "The silence that had lasted since Class 6 finally started to give way. Slowly at first. Then a little more easily.",
      "The person who once felt distant started becoming familiar. Something between us had changed.",
    ],
  },
  {
    kicker: "Chapter 3",
    title: "Unlimited Bakchodi",
    paragraphs: [
      "After that, the friendship filled itself with conversations, fun, random jokes and silly moments.",
      "Not every chat needed a reason. Some of them were just bakchodi — the kind that makes an ordinary day feel lighter.",
      "This is the fun side of us. Loud in spirit, a little nonsense, and very much ours.",
    ],
  },
  {
    kicker: "Chapter 4",
    title: "Fights & Patch-ups",
    paragraphs: [
      "Misunderstandings and arguments showed up too. Of course they did.",
      "A friendship with this much bakchodi was never going to be perfectly quiet. Some fights felt big for an hour and small by the next conversation.",
      "Patch-ups were part of the story. Warm, a little humorous in hindsight, and proof that the friendship was real enough to come back.",
    ],
  },
  {
    kicker: "Chapter 5",
    title: "My Favourite Roseyy",
    paragraphs: [
      "Anushtha. Merii Roseyy.",
      "Somewhere between a Class 6 misunderstanding and every conversation after Class 9, this friendship became something I genuinely appreciate.",
      "Not because every moment was perfect. Because your presence, the memories, and the happiness you bring are special — and I wanted you to have a place that says so.",
    ],
  },
  {
    kicker: "Chapter 6",
    title: "Things I Never Said",
    paragraphs: [
      "Some words never quite made it into a chat. They belong on a page.",
    ],
    letter: true,
  },
  {
    kicker: "Chapter 7",
    title: "A Few Promises",
    paragraphs: [
      "From Snowyy, simply and honestly. Nothing grand. Just things I want to keep.",
    ],
  },
];

export const PROMISES = [
  "Respect — even on the days we do not see a thing the same way.",
  "Support — the kind that stands beside you without making you smaller.",
  "Happiness — real, unforced, and yours to keep.",
  "Understanding — especially after the silly fights.",
  "More beautiful memories together. More laughter. More days worth keeping.",
];

export type FrameStyle = "polaroid" | "tape" | "soft";
export type Tilt = "left" | "right" | "none";

export type MemoryPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  frame: FrameStyle;
  tilt: Tilt;
};

export type Album = {
  id: string;
  title: string;
  intro: string;
  featured?: boolean;
  photos: MemoryPhoto[];
};

export const ALBUMS: Album[] = [
  {
    id: "little",
    title: "Our Little Memories",
    intro: "Smaller frames from smaller years. School days, a little celebration, and a Roseyy who was already herself.",
    photos: [
      {
        src: "/photos/06-img-170100.jpg",
        alt: "Childhood photograph of Anushtha in a green school uniform, holding a medal with a red ribbon.",
        caption: "School-day Roseyy, medal in hand.",
        width: 1080,
        height: 1440,
        frame: "polaroid",
        tilt: "left",
      },
      {
        src: "/photos/02-img-170025.jpg",
        alt: "Childhood photograph of little Anushtha holding a pink gift box.",
        caption: "A little celebration, held carefully.",
        width: 350,
        height: 431,
        frame: "tape",
        tilt: "right",
      },
    ],
  },
  {
    id: "childhood",
    title: "Childhood Moments",
    intro: "The early photographs. No edits, no stand-ins — just you, exactly as these pictures kept you.",
    photos: [
      {
        src: "/photos/05-img-170057.jpg",
        alt: "Childhood photograph of Anushtha in a traditional peach and red outfit.",
        caption: "Dressed up, and already unforgettable.",
        width: 774,
        height: 1032,
        frame: "soft",
        tilt: "right",
      },
      {
        src: "/photos/07-img-170105.jpg",
        alt: "Childhood photograph of Anushtha sitting by a door, chin resting on her hand, wearing a pink headband.",
        caption: "Chin in her hand. Thoughts of her own.",
        width: 864,
        height: 1152,
        frame: "polaroid",
        tilt: "left",
      },
    ],
  },
  {
    id: "beautiful",
    title: "Beautiful Moments",
    intro: "The later portraits. Same person, same softness, still the Roseyy this whole surprise was made for.",
    photos: [
      {
        src: "/photos/08-img-20261229.jpg",
        alt: "Recent portrait of Anushtha against a lilac background, one finger resting on her cheek.",
        caption: "A recent portrait. Still unmistakably you.",
        width: 720,
        height: 405,
        frame: "soft",
        tilt: "none",
      },
      {
        src: "/photos/01-img-170021.jpg",
        alt: "Portrait of Anushtha in a yellow floral outfit, smiling softly.",
        caption: "That yellow smile.",
        width: 1920,
        height: 1080,
        frame: "polaroid",
        tilt: "right",
      },
      {
        src: "/photos/04-img-170044.jpg",
        alt: "Photograph of Anushtha in pink, eyes closed, with a quiet smile.",
        caption: "Soft, sleepy, completely herself.",
        width: 1920,
        height: 1080,
        frame: "tape",
        tilt: "left",
      },
      {
        src: "/photos/03-img-170036.jpg",
        alt: "Another portrait of Anushtha in the yellow floral outfit, looking toward the camera.",
        caption: "Same light. Another quiet angle.",
        width: 1280,
        height: 720,
        frame: "soft",
        tilt: "none",
      },
    ],
  },
  {
    id: "friendship",
    title: "Our Friendship",
    intro: "The collage, kept aside on purpose. A real scrap from us — not a placeholder, not a stock frame.",
    featured: true,
    photos: [
      {
        src: "/photos/09-snapchat.jpg",
        alt: "A friendship collage photograph saved from Snapchat, shown exactly as it was shared.",
        caption: "Our little collage. A friendship memory, saved.",
        width: 1080,
        height: 1920,
        frame: "polaroid",
        tilt: "none",
      },
    ],
  },
];

export const ALL_PHOTOS: MemoryPhoto[] = ALBUMS.flatMap((album) => album.photos);

export type Accept = 0 | 1 | "both";

export type Question = {
  prompt: string;
  options: [string, string];
  accept: Accept;
  gentle?: string;
};

export const QUESTIONS: Question[] = [
  {
    prompt: "Hum dono pehli baar kis class mein mile the?",
    options: ["Class 6th", "Class 9th"],
    accept: 0,
  },
  {
    prompt: "Starting mein humne ek dusre se baat kyun nahi ki thi?",
    options: [
      "Dono ko lagta tha ki saamne wala rude hai.",
      "Dono ek dusre ko ignore karna chahte the.",
    ],
    accept: 0,
  },
  {
    prompt: "Humari conversations properly kis class mein shuru hui thi?",
    options: ["Class 8th", "Class 9th"],
    accept: 1,
  },
  {
    prompt: "Starting mein zyada rude kaun lagta tha?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Hum dono mein zyada nautanki kaun karta hai?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Gussa zyada kisko aata hai?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Fight hone ke baad sabse pehle normal kaun hota hai?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Overthinking zyada kaun karta hai?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Hum dono mein zyada cute kaun hai?",
    options: ["Roseyy", "Snowyy"],
    accept: 0,
  },
  {
    prompt: "Agar hum dono ek din school mein lock ho jaayein toh kya hoga?",
    options: ["Full masti!", "Full bakchodi!"],
    accept: "both",
  },
  {
    prompt: "Humari friendship ki sabse special cheez kya hai?",
    options: ["Humari bonding.", "Endless bakchodi."],
    accept: "both",
  },
  {
    prompt: "Drama zyada kaun karta hai?",
    options: ["Roseyy", "Snowyy"],
    accept: "both",
  },
  {
    prompt: "Fight hone ke baad kya hona chahiye?",
    options: ["Sorry bolo aur patch-up karo.", "Aur zyada nautanki karo."],
    accept: 0,
  },
  {
    prompt: "Humari friendship ke liye best word kya hai?",
    options: ["Unpredictable.", "Irreplaceable."],
    accept: 1,
  },
  {
    prompt: "Agar humari friendship ek movie hoti toh uska genre kya hota?",
    options: ["Comedy.", "Comedy + Emotional Drama."],
    accept: 1,
  },
  {
    prompt: "Roseyy, tum Snowyy ko kya bulati ho?",
    options: ["Merii Snowyy.", "Merii Bunny."],
    accept: 0,
  },
  {
    prompt: "Snowyy tumhe kya bulati haii?",
    options: ["Merii Roseyy.", "Merii Princess."],
    accept: 0,
  },
  {
    prompt: "Snowyy ki taraf se tumhare liye sabse important wish kya hai?",
    options: ["Always be happy.", "Always stay as you are."],
    accept: "both",
  },
  {
    prompt: "Roseyy ke liye best gift kya hoga?",
    options: ["A box full of memories.", "A lifetime of happiness."],
    accept: "both",
  },
  {
    prompt: "Roseyy, kya tumhe pata hai ki tum Snowyy ke liye kitni special ho?",
    options: ["Of course!", "Maybe..."],
    accept: 0,
    gentle: "Maybe nahi, Roseyy. Snowyy confirm karti hai — tum bohot special ho.",
  },
];

export const COMPLIMENTS = [
  "Wrong answer, Roseyy! But tumhari cuteness ka answer hamesha correct hai. 🌸",
  "Achha ji! Itna bhi nahi jaanti apne Snowyy ko? 😂",
  "Answer galat ho sakta hai, lekin tumhari smile nahi!",
  "Koi baat nahi, Roseyy. Tum toh phir bhi special ho!",
  "Hehe! Nice try, Merii Roseyy! ❤️",
  "Tumhare answers se zyada cute tumhari presence hai!",
  "Snowyy ki taraf se ek extra compliment tumhare liye!",
  "Galat ho gaya? Koi nahi — tumhari hansi ne answer cover kar diya.",
  "Plot twist: option alag nikla, Roseyy bilkul sahi hai.",
  "Snowyy confuse ho sakta hai, par tumhari vibe nahi.",
];

export const WARM_NOTES = [
  "Hehe, yeh wala Snowyy ko pasand aaya.",
  "Hehe, I like it my roseyyy...",
  "Bilkul tumhari si baat.",
  "Yeh answer thoda zyada pyaara nikla.",
  "Snowyy is quietly smiling at this one.",
  "Haan, Merii Roseyy. Yeh wala feel sahi hai.",
  "Noted — with a whole lot of affection.",
  "Achha, yeh toh humari story jaisa hai.",
  "Perfectly you.",
  "Is answer pe ek chhota sa smile aa gaya.",
  "Bas. Yahi energy chahiye thi.",
];
