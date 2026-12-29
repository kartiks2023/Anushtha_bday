import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as Sparkle, c as Flower2, l as ChevronRight, n as VolumeX, o as Pencil, r as Volume2, s as Heart, t as X, u as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { a as DialogOverlay, i as DialogDescription, l as Slot, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-C-F6r5Mc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PETALS = [
	{
		left: "6%",
		delay: "-2s",
		duration: "16s",
		size: 16,
		kind: "flower"
	},
	{
		left: "18%",
		delay: "-8s",
		duration: "19s",
		size: 14,
		kind: "heart"
	},
	{
		left: "31%",
		delay: "-5s",
		duration: "15s",
		size: 12,
		kind: "spark"
	},
	{
		left: "44%",
		delay: "-11s",
		duration: "21s",
		size: 18,
		kind: "flower"
	},
	{
		left: "57%",
		delay: "-3s",
		duration: "17s",
		size: 13,
		kind: "heart"
	},
	{
		left: "70%",
		delay: "-9s",
		duration: "18s",
		size: 15,
		kind: "flower"
	},
	{
		left: "82%",
		delay: "-6s",
		duration: "20s",
		size: 12,
		kind: "spark"
	},
	{
		left: "91%",
		delay: "-13s",
		duration: "16s",
		size: 16,
		kind: "heart"
	}
];
function Atmosphere() {
	const ring = (0, import_react.useRef)(null);
	const [sparks, setSparks] = (0, import_react.useState)([]);
	const idRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const fine = window.matchMedia("(pointer: fine)").matches;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!fine || reduce) return;
		let x = 0;
		let y = 0;
		let raf = 0;
		const move = (event) => {
			x = event.clientX;
			y = event.clientY;
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				if (ring.current) {
					ring.current.style.opacity = "1";
					ring.current.style.transform = `translate(${x}px, ${y}px)`;
				}
			});
		};
		window.addEventListener("pointermove", move);
		return () => {
			window.removeEventListener("pointermove", move);
			cancelAnimationFrame(raf);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const onPointer = (event) => {
			if (event.pointerType === "mouse") return;
			if (event.target?.closest("button, a, input, textarea, [role='dialog']")) return;
			const id = ++idRef.current;
			setSparks((current) => [...current.slice(-7), {
				id,
				x: event.clientX,
				y: event.clientY
			}]);
			window.setTimeout(() => {
				setSparks((current) => current.filter((spark) => spark.id !== id));
			}, 800);
		};
		window.addEventListener("pointerdown", onPointer);
		return () => window.removeEventListener("pointerdown", onPointer);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none fixed inset-0 z-30 overflow-hidden",
		"aria-hidden": "true",
		children: [PETALS.map((petal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "drift absolute top-0 text-rose/70",
			style: {
				left: petal.left,
				animationDelay: petal.delay,
				animationDuration: petal.duration
			},
			children: petal.kind === "flower" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flower2, { size: petal.size }) : petal.kind === "heart" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
				size: petal.size,
				fill: "currentColor"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkle, { size: petal.size })
		}, petal.left)), sparks.map((spark) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "heart-pop absolute text-rose",
			style: {
				left: spark.x,
				top: spark.y
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
				size: 18,
				fill: "currentColor"
			})
		}, spark.id))]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: ring,
		className: "pointer-events-none fixed top-0 left-0 z-40 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose/50 opacity-0 mix-blend-multiply md:block",
		"aria-hidden": "true"
	})] });
}
var LETTER_KEY = "rosey-letter-v1";
var LETTER = `Dear Merii Roseyy,

Kabhi socha nahi tha ki Class 6 mein mile do log, jo ek dusre ko rude samajhte the, Class 9 se itni saari baatein karne lagenge.

Time ke saath humne jokes share kiye, bakchodi ki, arguments kiye aur bahut saari memories banayi.

Ho sakta hai main har baar express na kar paun, lekin tumhari friendship mere liye genuinely special hai.

Thank you for being a part of so many memories.

I hope tumhari life hamesha happiness, success aur beautiful moments se bhari rahe.

Stay happy, keep smiling and never stop being yourself.

From,
Tumhara Snowyy ❄️`;
var CHAPTERS = [
	{
		kicker: "Chapter 1",
		title: "Two Strangers in Class 6",
		paragraphs: [
			"We first met in Class 6. Same classroom, same ordinary days — and almost no conversation between us.",
			"Not because there was nothing to say. Because each of us had already decided the other person was rude.",
			"Two strangers, one quiet misunderstanding, and a friendship that had not started yet."
		]
	},
	{
		kicker: "Chapter 2",
		title: "Finally, Class 9!",
		paragraphs: [
			"Our conversations properly began in Class 9.",
			"The silence that had lasted since Class 6 finally started to give way. Slowly at first. Then a little more easily.",
			"The person who once felt distant started becoming familiar. Something between us had changed."
		]
	},
	{
		kicker: "Chapter 3",
		title: "Unlimited Bakchodi",
		paragraphs: [
			"After that, the friendship filled itself with conversations, fun, random jokes and silly moments.",
			"Not every chat needed a reason. Some of them were just bakchodi — the kind that makes an ordinary day feel lighter.",
			"This is the fun side of us. Loud in spirit, a little nonsense, and very much ours."
		]
	},
	{
		kicker: "Chapter 4",
		title: "Fights & Patch-ups",
		paragraphs: [
			"Misunderstandings and arguments showed up too. Of course they did.",
			"A friendship with this much bakchodi was never going to be perfectly quiet. Some fights felt big for an hour and small by the next conversation.",
			"Patch-ups were part of the story. Warm, a little humorous in hindsight, and proof that the friendship was real enough to come back."
		]
	},
	{
		kicker: "Chapter 5",
		title: "My Favourite Roseyy",
		paragraphs: [
			"Anushtha. Merii Roseyy.",
			"Somewhere between a Class 6 misunderstanding and every conversation after Class 9, this friendship became something I genuinely appreciate.",
			"Not because every moment was perfect. Because your presence, the memories, and the happiness you bring are special — and I wanted you to have a place that says so."
		]
	},
	{
		kicker: "Chapter 6",
		title: "Things I Never Said",
		paragraphs: ["Some words never quite made it into a chat. They belong on a page."],
		letter: true
	},
	{
		kicker: "Chapter 7",
		title: "A Few Promises",
		paragraphs: ["From Snowyy, simply and honestly. Nothing grand. Just things I want to keep."]
	}
];
var PROMISES = [
	"Respect — even on the days we do not see a thing the same way.",
	"Support — the kind that stands beside you without making you smaller.",
	"Happiness — real, unforced, and yours to keep.",
	"Understanding — especially after the silly fights.",
	"More beautiful memories together. More laughter. More days worth keeping."
];
var ALBUMS = [
	{
		id: "little",
		title: "Our Little Memories",
		intro: "Smaller frames from smaller years. School days, a little celebration, and a Roseyy who was already herself.",
		photos: [{
			src: "/photos/06-img-170100.jpg",
			alt: "Childhood photograph of Anushtha in a green school uniform, holding a medal with a red ribbon.",
			caption: "School-day Roseyy, medal in hand.",
			width: 1080,
			height: 1440,
			frame: "polaroid",
			tilt: "left"
		}, {
			src: "/photos/02-img-170025.jpg",
			alt: "Childhood photograph of little Anushtha holding a pink gift box.",
			caption: "A little celebration, held carefully.",
			width: 350,
			height: 431,
			frame: "tape",
			tilt: "right"
		}]
	},
	{
		id: "childhood",
		title: "Childhood Moments",
		intro: "The early photographs. No edits, no stand-ins — just you, exactly as these pictures kept you.",
		photos: [{
			src: "/photos/05-img-170057.jpg",
			alt: "Childhood photograph of Anushtha in a traditional peach and red outfit.",
			caption: "Dressed up, and already unforgettable.",
			width: 774,
			height: 1032,
			frame: "soft",
			tilt: "right"
		}, {
			src: "/photos/07-img-170105.jpg",
			alt: "Childhood photograph of Anushtha sitting by a door, chin resting on her hand, wearing a pink headband.",
			caption: "Chin in her hand. Thoughts of her own.",
			width: 864,
			height: 1152,
			frame: "polaroid",
			tilt: "left"
		}]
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
				tilt: "none"
			},
			{
				src: "/photos/01-img-170021.jpg",
				alt: "Portrait of Anushtha in a yellow floral outfit, smiling softly.",
				caption: "That yellow smile.",
				width: 1920,
				height: 1080,
				frame: "polaroid",
				tilt: "right"
			},
			{
				src: "/photos/04-img-170044.jpg",
				alt: "Photograph of Anushtha in pink, eyes closed, with a quiet smile.",
				caption: "Soft, sleepy, completely herself.",
				width: 1920,
				height: 1080,
				frame: "tape",
				tilt: "left"
			},
			{
				src: "/photos/03-img-170036.jpg",
				alt: "Another portrait of Anushtha in the yellow floral outfit, looking toward the camera.",
				caption: "Same light. Another quiet angle.",
				width: 1280,
				height: 720,
				frame: "soft",
				tilt: "none"
			}
		]
	},
	{
		id: "friendship",
		title: "Our Friendship",
		intro: "The collage, kept aside on purpose. A real scrap from us — not a placeholder, not a stock frame.",
		featured: true,
		photos: [{
			src: "/photos/09-snapchat.jpg",
			alt: "A friendship collage photograph saved from Snapchat, shown exactly as it was shared.",
			caption: "Our little collage. A friendship memory, saved.",
			width: 1080,
			height: 1920,
			frame: "polaroid",
			tilt: "none"
		}]
	}
];
var ALL_PHOTOS = ALBUMS.flatMap((album) => album.photos);
var QUESTIONS = [
	{
		prompt: "Hum dono pehli baar kis class mein mile the?",
		options: ["Class 6th", "Class 9th"],
		accept: 0
	},
	{
		prompt: "Starting mein humne ek dusre se baat kyun nahi ki thi?",
		options: ["Dono ko lagta tha ki saamne wala rude hai.", "Dono ek dusre ko ignore karna chahte the."],
		accept: 0
	},
	{
		prompt: "Humari conversations properly kis class mein shuru hui thi?",
		options: ["Class 8th", "Class 9th"],
		accept: 1
	},
	{
		prompt: "Starting mein zyada rude kaun lagta tha?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Hum dono mein zyada nautanki kaun karta hai?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Gussa zyada kisko aata hai?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Fight hone ke baad sabse pehle normal kaun hota hai?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Overthinking zyada kaun karta hai?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Hum dono mein zyada cute kaun hai?",
		options: ["Roseyy", "Snowyy"],
		accept: 0
	},
	{
		prompt: "Agar hum dono ek din school mein lock ho jaayein toh kya hoga?",
		options: ["Full masti!", "Full bakchodi!"],
		accept: "both"
	},
	{
		prompt: "Humari friendship ki sabse special cheez kya hai?",
		options: ["Humari bonding.", "Endless bakchodi."],
		accept: "both"
	},
	{
		prompt: "Drama zyada kaun karta hai?",
		options: ["Roseyy", "Snowyy"],
		accept: "both"
	},
	{
		prompt: "Fight hone ke baad kya hona chahiye?",
		options: ["Sorry bolo aur patch-up karo.", "Aur zyada nautanki karo."],
		accept: 0
	},
	{
		prompt: "Humari friendship ke liye best word kya hai?",
		options: ["Unpredictable.", "Irreplaceable."],
		accept: 1
	},
	{
		prompt: "Agar humari friendship ek movie hoti toh uska genre kya hota?",
		options: ["Comedy.", "Comedy + Emotional Drama."],
		accept: 1
	},
	{
		prompt: "Roseyy, tum Snowyy ko kya bulati ho?",
		options: ["Merii Snowyy.", "Merii Bunny."],
		accept: 0
	},
	{
		prompt: "Snowyy tumhe kya bulata hai?",
		options: ["Merii Roseyy.", "Merii Princess."],
		accept: 0
	},
	{
		prompt: "Snowyy ki taraf se tumhare liye sabse important wish kya hai?",
		options: ["Always be happy.", "Always stay as you are."],
		accept: "both"
	},
	{
		prompt: "Roseyy ke liye best gift kya hoga?",
		options: ["A box full of memories.", "A lifetime of happiness."],
		accept: "both"
	},
	{
		prompt: "Roseyy, kya tumhe pata hai ki tum Snowyy ke liye kitni special ho?",
		options: ["Of course!", "Maybe..."],
		accept: 0,
		gentle: "Maybe nahi, Roseyy. Snowyy confirm karta hai — tum bohot special ho."
	}
];
var COMPLIMENTS = [
	"Wrong answer, Roseyy! But tumhari cuteness ka answer hamesha correct hai. 🌸",
	"Achha ji! Itna bhi nahi jaanti apne Snowyy ko? 😂",
	"Answer galat ho sakta hai, lekin tumhari smile nahi!",
	"Koi baat nahi, Roseyy. Tum toh phir bhi special ho!",
	"Hehe! Nice try, Merii Roseyy! ❤️",
	"Tumhare answers se zyada cute tumhari presence hai!",
	"Snowyy ki taraf se ek extra compliment tumhare liye!",
	"Galat ho gaya? Koi nahi — tumhari hansi ne answer cover kar diya.",
	"Plot twist: option alag nikla, Roseyy bilkul sahi hai.",
	"Snowyy confuse ho sakta hai, par tumhari vibe nahi."
];
var WARM_NOTES = [
	"Hehe, yeh wala Snowyy ko pasand aaya.",
	"Bilkul tumhari si baat.",
	"Yeh answer thoda zyada pyaara nikla.",
	"Snowyy is quietly smiling at this one.",
	"Haan, Merii Roseyy. Yeh wala feel sahi hai.",
	"Noted — with a whole lot of affection.",
	"Achha, yeh toh humari story jaisa hai.",
	"Perfectly you.",
	"Is answer pe ek chhota sa smile aa gaya.",
	"Bas. Yahi energy chahiye thi."
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2 text-center font-serif text-lg leading-tight transition duration-200 disabled:cursor-not-allowed disabled:opacity-45", {
	variants: { variant: {
		primary: "bg-rose text-paper shadow-md hover:bg-rose/90",
		ghost: "border border-blush bg-paper/80 text-ink hover:bg-blush",
		quiet: "min-h-11 bg-transparent px-3 text-rose underline-offset-4 hover:underline"
	} },
	defaultVariants: { variant: "primary" }
});
function Button({ className, variant, asChild, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({ variant }), className),
		type: asChild ? void 0 : type,
		...props
	});
}
function Story({ onDone }) {
	const [index, setIndex] = (0, import_react.useState)(0);
	const chapter = CHAPTERS[index];
	const last = index === CHAPTERS.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto w-full max-w-xl px-4 pt-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center font-serif text-sm tracking-[0.22em] text-muted uppercase",
				children: "Our story"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-center font-serif text-base text-rose",
				children: [
					"Chapter ",
					index + 1,
					" of ",
					CHAPTERS.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex justify-center gap-2",
				"aria-hidden": "true",
				children: CHAPTERS.map((item, dot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: dot === index ? "h-1.5 w-6 rounded-full bg-rose" : "h-1.5 w-1.5 rounded-full bg-blush" }, item.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "page-in mt-6 rounded-3xl border border-blush bg-paper/85 px-5 py-7 shadow-xl sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-sm tracking-[0.18em] text-rose uppercase",
						children: chapter.kicker
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-5xl leading-none text-ink text-balance",
						children: chapter.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-4 text-xl leading-relaxed text-pretty",
						children: chapter.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph))
					}),
					chapter.letter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 rounded-2xl border border-dashed border-rose/40 bg-cream/80 px-4 py-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl leading-snug whitespace-pre-wrap text-ink",
							children: LETTER
						})
					}) : null,
					index === CHAPTERS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-3",
						children: PROMISES.map((promise) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-2xl bg-blush/50 px-4 py-3 text-lg leading-snug",
							children: promise
						}, promise))
					}) : null
				]
			}, chapter.title),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					onClick: () => setIndex((value) => value - 1),
					disabled: index === 0,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
						size: 18,
						"aria-hidden": "true"
					}), "Back"]
				}), last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: onDone,
					children: ["Open the album", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						size: 18,
						"aria-hidden": "true"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setIndex((value) => value + 1),
					children: ["Next Chapter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						size: 18,
						"aria-hidden": "true"
					})]
				})]
			})
		]
	});
}
var TILT = {
	left: "sm:-rotate-1",
	right: "sm:rotate-1",
	none: ""
};
function Frame({ photo, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
		className: cn("min-w-0", TILT[photo.tilt]),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onOpen(photo),
			className: "frame-lift w-full rounded-2xl border border-blush bg-paper p-3 text-left shadow-lg sm:p-4",
			children: [
				photo.frame === "tape" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto mb-3 block h-4 w-16 -rotate-2 rounded-sm bg-lavender/80",
					"aria-hidden": "true"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photo.src,
					alt: photo.alt,
					width: photo.width,
					height: photo.height,
					loading: "lazy",
					decoding: "async",
					className: "h-auto w-full rounded-lg bg-cream"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: cn("px-1 text-center font-display text-2xl leading-tight text-rose", photo.frame === "polaroid" ? "pt-4 pb-2" : "pt-3"),
					children: photo.caption
				})
			]
		})
	});
}
function Gallery({ onDone }) {
	const [open, setOpen] = (0, import_react.useState)(null);
	const index = open ? ALL_PHOTOS.findIndex((photo) => photo.src === open.src) : -1;
	function step(dir) {
		if (index < 0) return;
		const next = (index + dir + ALL_PHOTOS.length) % ALL_PHOTOS.length;
		setOpen(ALL_PHOTOS[next] ?? null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto w-full max-w-5xl px-4 pt-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center font-serif text-sm tracking-[0.22em] text-muted uppercase",
				children: "The scrapbook"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-center font-display text-5xl leading-none text-ink text-balance sm:text-6xl",
				children: "Roseyy's Memories"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-4 max-w-xl text-center text-xl text-pretty text-muted",
				children: "Real photographs only. Nothing here was generated, replaced, or dressed up as someone else."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 space-y-14",
				children: ALBUMS.map((album) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-labelledby": `album-${album.id}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: `album-${album.id}`,
							className: "font-display text-4xl text-ink sm:text-5xl",
							children: album.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-lg text-muted",
							children: album.intro
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("mt-6 grid gap-6", album.featured ? "grid-cols-1" : "sm:grid-cols-2"),
							children: album.photos.map((photo) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: album.featured ? "mx-auto w-full max-w-md" : void 0,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
									photo,
									onOpen: setOpen
								})
							}, photo.src))
						})
					]
				}, album.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: onDone,
					children: ["I'm ready for the quiz", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						size: 18,
						"aria-hidden": "true"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: open !== null,
				onOpenChange: (next) => !next && setOpen(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "sr-only",
							children: open?.caption ?? "Photograph"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "sr-only",
							children: "Full photograph. Use the arrows to move through the album."
						}),
						open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: open.src,
							alt: open.alt,
							className: "max-h-[72dvh] w-auto max-w-full rounded-xl bg-paper object-contain shadow-2xl"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-lg text-center font-display text-3xl text-paper",
							children: open?.caption
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => step(-1),
									"aria-label": "Previous photograph",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "primary",
										"aria-label": "Close photograph",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }), "Close"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => step(1),
									"aria-label": "Next photograph",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
								})
							]
						})
					]
				})] })
			})
		]
	});
}
function pickLine(pool, last) {
	let index = Math.floor(Math.random() * pool.length);
	if (pool.length > 1 && index === last.current) index = (index + 1) % pool.length;
	last.current = index;
	return pool[index] ?? pool[0] ?? "";
}
function Quiz({ onDone }) {
	const [step, setStep] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	const lastWarm = (0, import_react.useRef)(-1);
	const lastSoft = (0, import_react.useRef)(-1);
	const done = step >= QUESTIONS.length;
	const question = QUESTIONS[step];
	const progress = done ? 100 : step / QUESTIONS.length * 100;
	function choose(index) {
		if (!question || picked !== null) return;
		if (question.accept === "both" || question.accept === index) setNote(pickLine(WARM_NOTES, lastWarm));
		else if (question.gentle) setNote(question.gentle);
		else setNote(pickLine(COMPLIMENTS, lastSoft));
		setPicked(index);
	}
	function next() {
		setPicked(null);
		setNote(null);
		setStep((value) => value + 1);
	}
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto flex min-h-[70dvh] w-full max-w-xl flex-col items-center justify-center px-4 pt-10 pb-28 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stage-in rounded-3xl border border-blush bg-paper/85 px-6 py-10 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-5xl leading-none text-ink text-balance",
					children: "Yayyy Roseyy! You completed our little friendship quiz! 🌹"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-2xl leading-snug text-pretty",
					children: "20 questions toh bas ek bahana tha... tumhe yaad dilane ka ki humari friendship kitni special hai."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-8",
					onClick: onDone,
					children: "Continue to Your Surprise 💗"
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto w-full max-w-xl px-4 pt-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center font-serif text-sm tracking-[0.22em] text-muted uppercase",
				children: "The special quiz"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-center font-display text-5xl text-ink",
				children: "For Roseyy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-center font-serif text-lg tabular-nums text-rose",
				children: [
					"Question ",
					step + 1,
					" of ",
					QUESTIONS.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-blush",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-rose transition-[width] duration-300",
					style: { width: `${progress}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-3xl border border-blush bg-paper/85 px-5 py-7 shadow-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif text-2xl leading-snug text-balance sm:text-3xl",
						children: question.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-3",
						children: question.options.map((option, index) => {
							const selected = picked === index;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: picked !== null,
								onClick: () => choose(index),
								className: cn("min-h-14 rounded-2xl border px-4 py-3 text-left font-serif text-xl leading-snug transition", selected ? "border-rose bg-blush text-ink" : "border-blush bg-cream/70 hover:border-rose/50", picked !== null && !selected && "opacity-60"),
								children: option
							}, option);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 min-h-16 font-display text-2xl leading-snug text-rose",
						"aria-live": "polite",
						children: note
					}),
					picked !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: next,
						children: step === QUESTIONS.length - 1 ? "See the last note" : "Next question"
					}) : null
				]
			})
		]
	});
}
function Letter({ onDone }) {
	const [text, setText] = (0, import_react.useState)(LETTER);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(LETTER);
	(0, import_react.useEffect)(() => {
		const saved = window.localStorage.getItem(LETTER_KEY);
		if (saved && saved.trim()) {
			setText(saved);
			setDraft(saved);
		}
	}, []);
	function save() {
		const next = draft.trim() ? draft : LETTER;
		setText(next);
		setDraft(next);
		window.localStorage.setItem(LETTER_KEY, next);
		setEditing(false);
	}
	function restore() {
		setText(LETTER);
		setDraft(LETTER);
		window.localStorage.removeItem(LETTER_KEY);
		setEditing(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto w-full max-w-xl px-4 pt-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center font-serif text-sm tracking-[0.22em] text-muted uppercase",
				children: "A note to keep"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-center font-display text-5xl leading-none text-ink text-balance",
				children: "The Unsaid Appreciation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-4 max-w-md text-center text-lg text-pretty text-muted",
				children: "You met these words once in the story. Here they are again, like a note you can keep — and, if you ever want, rewrite."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "relative mt-6 rounded-3xl border border-blush bg-paper px-5 py-8 shadow-xl sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-rose text-paper shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
						size: 18,
						fill: "currentColor",
						"aria-hidden": "true"
					})
				}), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Letter wording"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						rows: 16,
						className: "w-full resize-y rounded-2xl border border-blush bg-cream/60 p-4 font-display text-2xl leading-snug text-ink"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl leading-snug whitespace-pre-wrap text-ink sm:text-3xl",
					children: text
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap items-center gap-3",
				children: [editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: save,
					children: "Save this wording"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setEditing(false),
					children: "Cancel"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					onClick: () => setEditing(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
						size: 16,
						"aria-hidden": "true"
					}), "Edit wording"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: restore,
					children: "Restore Snowyy's note"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onDone,
					children: "Now, the real surprise"
				})
			})
		]
	});
}
var COLORS = [
	"#b85a6c",
	"#f3d4db",
	"#ddd3ef",
	"#fffaf6",
	"#e7c27a",
	"#8d6d86"
];
function burst(width, height) {
	const particles = [];
	const origins = [
		{
			x: width * .08,
			y: height * .72
		},
		{
			x: width * .92,
			y: height * .7
		},
		{
			x: width * .5,
			y: height * .15
		},
		{
			x: width * .2,
			y: height * .2
		},
		{
			x: width * .8,
			y: height * .22
		}
	];
	for (const origin of origins) for (let i = 0; i < 28; i += 1) {
		const angle = Math.random() * Math.PI * 2;
		const speed = 2.2 + Math.random() * 6;
		particles.push({
			x: origin.x,
			y: origin.y,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed - 2,
			w: 6 + Math.random() * 8,
			h: 8 + Math.random() * 12,
			rot: Math.random() * Math.PI,
			spin: (Math.random() - .5) * .2,
			color: COLORS[i % COLORS.length] ?? COLORS[0],
			life: 1,
			shape: i % 3 === 0 ? "diamond" : i % 3 === 1 ? "circle" : "rect"
		});
	}
	return particles;
}
function Finale({ onDone }) {
	const canvasRef = (0, import_react.useRef)(null);
	const [phase, setPhase] = (0, import_react.useState)("veil");
	const [showButton, setShowButton] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const wait = reduce ? 200 : 1600;
		const buttonAt = reduce ? 400 : 2800;
		const bloomTimer = window.setTimeout(() => setPhase("bloom"), wait);
		const buttonTimer = window.setTimeout(() => setShowButton(true), buttonAt);
		return () => {
			window.clearTimeout(bloomTimer);
			window.clearTimeout(buttonTimer);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (phase !== "bloom") return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const context = canvas.getContext("2d");
		if (!context) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let alive = true;
		let raf = 0;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		function resize() {
			if (!canvas) return;
			canvas.width = Math.floor(window.innerWidth * dpr);
			canvas.height = Math.floor(window.innerHeight * dpr);
			canvas.style.width = `${window.innerWidth}px`;
			canvas.style.height = `${window.innerHeight}px`;
		}
		resize();
		window.addEventListener("resize", resize);
		let particles = reduce ? [] : burst(window.innerWidth, window.innerHeight);
		const tick = () => {
			if (!alive || !canvas || !context) return;
			context.setTransform(dpr, 0, 0, dpr, 0, 0);
			context.clearRect(0, 0, window.innerWidth, window.innerHeight);
			particles = particles.filter((particle) => particle.life > .02 && particle.y < window.innerHeight + 40);
			for (const particle of particles) {
				particle.vy += .06;
				particle.x += particle.vx;
				particle.y += particle.vy;
				particle.rot += particle.spin;
				particle.life *= .992;
				context.save();
				context.translate(particle.x, particle.y);
				context.rotate(particle.rot);
				context.globalAlpha = Math.max(0, particle.life);
				context.fillStyle = particle.color;
				if (particle.shape === "circle") {
					context.beginPath();
					context.arc(0, 0, particle.w / 2, 0, Math.PI * 2);
					context.fill();
				} else if (particle.shape === "diamond") {
					context.beginPath();
					context.moveTo(0, -particle.h / 2);
					context.lineTo(particle.w / 2, 0);
					context.lineTo(0, particle.h / 2);
					context.lineTo(-particle.w / 2, 0);
					context.closePath();
					context.fill();
				} else context.fillRect(-particle.w / 2, -particle.h / 2, particle.w, particle.h);
				context.restore();
			}
			if (particles.length > 0) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => {
			alive = false;
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, [phase]);
	const revealed = phase === "bloom";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-dvh overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `absolute inset-0 transition-opacity duration-1000 ${revealed ? "opacity-100" : "opacity-25"}`,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-cream" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-16 -left-10 h-72 w-72 rounded-full bg-blush" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-10 right-0 h-80 w-80 rounded-full bg-lavender" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-blush/80" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-ink/60 transition-opacity duration-1000 ${revealed ? "opacity-0" : "opacity-100"}` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "pointer-events-none fixed inset-0 z-20",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-5 py-16 pb-28 text-center",
				children: !revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl text-paper",
					children: "Hold on, Roseyy..."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rise-in",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/photos/01-img-170021.jpg",
							alt: "Anushtha smiling in a yellow floral outfit.",
							width: 1920,
							height: 1080,
							className: "mx-auto mb-6 h-auto w-full max-w-md rounded-2xl border-4 border-paper shadow-2xl"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-5xl leading-none text-ink text-balance sm:text-7xl",
							children: "HAPPY BIRTHDAY MERII ROSEYY! 🌹🎂"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-5 max-w-xl font-serif text-2xl leading-snug text-pretty sm:text-3xl",
							children: "Keep Smiling, Keep Shining & Keep Being The Amazing Person You Are!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-4 max-w-lg text-xl leading-snug text-pretty whitespace-pre-wrap",
							children: "With lots of memories, unlimited bakchodi and best wishes...\nFrom Your Snowyy ❄️"
						}),
						showButton ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-8",
							onClick: onDone,
							children: "One last thing"
						}) : null
					]
				})
			})
		]
	});
}
function Ending({ onReplay }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-5 pt-10 pb-28 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stage-in rounded-3xl border border-blush bg-paper/85 px-6 py-10 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-5xl leading-none text-ink text-balance",
					children: "One last thing, Roseyy..."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-2xl leading-snug text-pretty",
					children: "Thank you for being a beautiful part of my journey. Here's to more memories, more laughter and countless moments ahead."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-8",
					onClick: onReplay,
					children: "Replay Our Little Story ❤️"
				})
			]
		})
	});
}
var NAV = [
	{
		id: "story",
		label: "Story"
	},
	{
		id: "gallery",
		label: "Album"
	},
	{
		id: "quiz",
		label: "Quiz"
	},
	{
		id: "letter",
		label: "Letter"
	},
	{
		id: "finale",
		label: "Surprise"
	}
];
var ORDER = [
	"welcome",
	"story",
	"gallery",
	"quiz",
	"letter",
	"finale",
	"ending"
];
function Experience() {
	const audioRef = (0, import_react.useRef)(null);
	const volumeRef = (0, import_react.useRef)(.4);
	const fadeToken = (0, import_react.useRef)(0);
	const [stage, setStage] = (0, import_react.useState)("welcome");
	const [reached, setReached] = (0, import_react.useState)(0);
	const [run, setRun] = (0, import_react.useState)(0);
	const [finaleKey, setFinaleKey] = (0, import_react.useState)(0);
	const [musicOn, setMusicOn] = (0, import_react.useState)(false);
	const [volume, setVolume] = (0, import_react.useState)(40);
	function fade(to, ms, done) {
		const audio = audioRef.current;
		if (!audio) return;
		const token = ++fadeToken.current;
		const from = audio.volume;
		const start = performance.now();
		const step = (now) => {
			if (fadeToken.current !== token) return;
			const progress = Math.min(1, (now - start) / ms);
			audio.volume = from + (to - from) * progress;
			if (progress < 1) requestAnimationFrame(step);
			else done?.();
		};
		requestAnimationFrame(step);
	}
	async function startMusic() {
		const audio = audioRef.current;
		if (!audio) return;
		try {
			if (audio.paused) {
				audio.volume = 0;
				await audio.play();
			}
			setMusicOn(true);
			fade(volumeRef.current, 1100);
		} catch {
			setMusicOn(false);
		}
	}
	function stopMusic() {
		const audio = audioRef.current;
		if (!audio) return;
		setMusicOn(false);
		fade(0, 450, () => {
			audio.pause();
		});
	}
	function go(next) {
		const index = ORDER.indexOf(next);
		setReached((current) => Math.max(current, index));
		if (next === "finale") setFinaleKey((value) => value + 1);
		setStage(next);
	}
	function openSurprise() {
		startMusic();
		go("story");
	}
	function replay() {
		setRun((value) => value + 1);
		setReached(0);
		setStage("welcome");
	}
	const showNav = stage !== "welcome" && stage !== "finale" && stage !== "ending";
	const navHighlight = stage === "ending" ? "finale" : stage;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				src: "/music/soft-piano.wav",
				loop: true,
				preload: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atmosphere, {}),
			showNav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "sticky top-0 z-20 border-b border-blush/80 bg-paper/80 backdrop-blur-md",
				"aria-label": "Surprise sections",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mx-auto flex max-w-3xl gap-1 overflow-x-auto px-3 py-2",
					children: NAV.map((item) => {
						const locked = ORDER.indexOf(item.id) > reached;
						const current = navHighlight === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: locked,
							onClick: () => go(item.id),
							className: cn("min-h-11 rounded-full px-3 font-serif text-base", current ? "bg-rose text-paper" : "text-ink hover:bg-blush", locked && "opacity-40"),
							children: item.label
						}) }, item.id);
					})
				})
			}) : null,
			stage === "welcome" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "stage-in mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-5 pb-28 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full rounded-3xl border border-blush bg-paper/80 px-6 py-10 shadow-xl backdrop-blur-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-sm tracking-[0.24em] text-rose uppercase",
							children: "For Anushtha"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 font-display text-6xl leading-none text-ink text-balance sm:text-7xl",
							children: "Heyyy Merii Roseyy! 🌹"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-2xl leading-snug text-pretty",
							children: "Someone has created a little world of memories, smiles, silly fights and endless appreciation... just for you."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-8 px-7 text-xl",
							onClick: openSurprise,
							children: "Open Your Little Surprise ✨"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 font-display text-2xl text-muted",
							children: "From your Snowyy"
						})
					]
				})
			}) : null,
			stage === "story" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, { onDone: () => go("gallery") }, run) : null,
			stage === "gallery" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, { onDone: () => go("quiz") }, run) : null,
			stage === "quiz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, { onDone: () => go("letter") }, run) : null,
			stage === "letter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Letter, { onDone: () => go("finale") }, run) : null,
			stage === "finale" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Finale, { onDone: () => go("ending") }, finaleKey) : null,
			stage === "ending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ending, { onReplay: replay }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-40 border-t border-blush bg-paper/92 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-3xl items-center gap-3 px-4 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": musicOn,
						onClick: () => musicOn ? stopMusic() : void startMusic(),
						className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-blush px-3 font-serif text-base text-ink",
						children: [musicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
							size: 18,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
							size: 18,
							"aria-hidden": "true"
						}), musicOn ? "Piano on" : "Piano off"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-w-0 flex-1 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden font-serif text-base text-muted sm:inline",
							children: "Volume"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: volume,
							"aria-label": "Piano volume",
							className: "w-full",
							onChange: (event) => {
								const next = Number(event.target.value);
								setVolume(next);
								volumeRef.current = next / 100;
								const audio = audioRef.current;
								if (audio && musicOn) {
									fadeToken.current += 1;
									audio.volume = volumeRef.current;
								}
							}
						})]
					})]
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {});
}
export { Home as component };
