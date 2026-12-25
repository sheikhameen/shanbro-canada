const where = "Pickering, Ajax and Scarborough";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type SectionBody = string | readonly string[];

type Section = readonly [heading: string, body: SectionBody];

type FAQItem = readonly [question: string, answer: string];

type PageOptions = {
	title?: string;
	desc?: string;
	type?: string;
	parent?: string;
	nav: string;
	h1: string;
	intro: string;
	sections?: readonly Section[];
	faq?: readonly FAQItem[];
	cards?: readonly string[];
};

type PageData = PageOptions & {
	title: string;
	desc: string;
};

type ServiceDefinition = readonly [
	slug: string,
	category: CategoryKey,
	nav: string,
	intro: string,
	signs: readonly string[],
	send: string,
	question: string,
	answer: string,
];

type GuideDefinition = readonly [
	slug: string,
	nav: string,
	intro: string,
	relatedService: string,
	sections: readonly Section[],
];

// -----------------------------------------------------------------------------
// Pages
// -----------------------------------------------------------------------------

export const PAGES: Record<string, PageData> = {};

function add(slug: string, options: PageOptions): PageData {
	const page: PageData = {
		title: options.title ?? `${options.h1} | Maxx Handyman`,
		desc: options.desc ?? `${options.intro} Serving ${where}. Free estimates.`,
		...options,
	};

	PAGES[slug] = page;

	return page;
}

// -----------------------------------------------------------------------------
// Categories
// -----------------------------------------------------------------------------

export const CATS = {
	electrician: "Electrical",
	plumber: "Plumbing",
	handyman: "Handyman",
} as const;

type CategoryKey = keyof typeof CATS;

// -----------------------------------------------------------------------------
// Services
// -----------------------------------------------------------------------------

const services: readonly ServiceDefinition[] = [
	[
		"breaker-panel-repair",
		"electrician",
		"Breaker panel repair",
		"Help with damaged, outdated or tripping breaker panels.",
		[
			"Breakers trip again and again",
			"The panel feels warm or buzzes",
			"You need more circuits",
		],
		"a photo of the closed panel and its labels",
		"Is a warm panel urgent?",
		"Yes. Call right away, and call 911 if you see smoke or flames.",
	],
	[
		"wiring-repairs",
		"electrician",
		"Wiring repairs",
		"Repairs for dead outlets, faulty switches and flickering lights.",
		[
			"An outlet has stopped working",
			"Lights flicker or dim",
			"A switch crackles",
		],
		"which rooms are affected and when it started",
		"Can I keep using a scorched outlet?",
		"No. Stop using it until it has been checked.",
	],
	[
		"ceiling-fan-installation",
		"electrician",
		"Ceiling fan installation",
		"New ceiling fans fitted and noisy or wobbling fans repaired.",
		[
			"The fan wobbles or hums",
			"The speeds do not work",
			"You are replacing a light with a fan",
		],
		"your ceiling height and a photo of the current fitting",
		"Can a fan go where a light is now?",
		"Often, but the ceiling box must be rated to support a fan.",
	],
	[
		"leak-repair",
		"plumber",
		"Leak repair",
		"Finding and fixing leaks before they damage floors and cabinets.",
		[
			"Damp cabinet floors",
			"Stains on a ceiling or wall",
			"A water bill that has jumped",
		],
		"a photo or short video of the leak",
		"What should I do first?",
		"Shut off the water and keep clear of wet electrics.",
	],
	[
		"tap-and-toilet-repair",
		"plumber",
		"Tap and toilet repair",
		"Fixes for dripping taps and running or loose toilets.",
		[
			"A tap drips when closed",
			"The toilet keeps filling",
			"The toilet rocks on the floor",
		],
		"the brand, if you can see it, and a photo",
		"Repair or replace?",
		"We look at the condition and talk through both before starting.",
	],
	[
		"sink-installation",
		"plumber",
		"Sink installation",
		"Kitchen and bathroom sinks and fixtures installed or replaced.",
		[
			"The sink is cracked or stained",
			"You are updating a vanity",
			"The drain fittings leak",
		],
		"sink measurements and a photo underneath",
		"Can I buy the sink myself?",
		"Ask us first with the model, so we can check it fits.",
	],
	[
		"tv-mounting",
		"handyman",
		"TV mounting",
		"Secure TV wall mounting at a comfortable viewing height.",
		[
			"A new TV needs hanging",
			"An old bracket is loose",
			"You want a tidier wall",
		],
		"the TV size, wall type and whether you have a bracket",
		"Can it go above a fireplace?",
		"Sometimes. Heat and viewing height need checking first.",
	],
	[
		"furniture-assembly",
		"handyman",
		"Furniture assembly",
		"Flat-pack furniture and shelving assembled and secured.",
		[
			"Boxes are still unopened",
			"A unit feels unsteady",
			"Shelves need wall fixing",
		],
		"the product names or links",
		"Do you anchor tall furniture?",
		"Ask for it in your message. It helps prevent tipping.",
	],
	[
		"drywall-repair",
		"handyman",
		"Drywall installation and repair",
		"Holes, cracks and damaged drywall repaired or replaced.",
		[
			"Holes from handles or anchors",
			"Cracks along joints",
			"Water-damaged patches",
		],
		"a photo with something beside it for scale",
		"Should a leak be fixed first?",
		"Yes, the source should be fixed and the wall dry before patching.",
	],
	[
		"painting-and-wallpaper",
		"handyman",
		"Painting and wallpaper",
		"Interior painting and wallpaper for rooms large and small.",
		[
			"Walls are marked or faded",
			"You are moving in or out",
			"You want a feature wall",
		],
		"room sizes and photos of the walls",
		"Who buys the paint?",
		"Tell us your preference and we include it in the estimate discussion.",
	],
	[
		"flooring",
		"handyman",
		"Flooring installation",
		"Floor installation and replacement for worn or damaged rooms.",
		[
			"Boards are lifting or scratched",
			"Carpet is due for replacing",
			"You are finishing a room",
		],
		"the room size, current floor and new material",
		"What affects the price?",
		"Room size, material and the condition of the floor underneath.",
	],
	[
		"insulation",
		"handyman",
		"Insulation services",
		"Insulation added where rooms are cold or draughty.",
		[
			"One room is always colder",
			"You feel draughts",
			"A wall or ceiling is already open",
		],
		"which area you mean and a photo",
		"When is the easiest time?",
		"While walls or ceilings are open during other work.",
	],
];

for (const [
	slug,
	category,
	nav,
	intro,
	signs,
	send,
	question,
	answer,
] of services) {
	add(slug, {
		type: "service",
		parent: category,
		nav,
		h1: `${nav} in Pickering & Ajax`,
		intro,
		sections: [
			["Signs you may need this", signs],
			["For a quicker estimate", `Send us ${send}.`],
		],
		faq: [[question, answer]],
		cards: services
			.filter((service) => service[1] === category && service[0] !== slug)
			.map((service) => service[0]),
	});
}

// -----------------------------------------------------------------------------
// Category pages
// -----------------------------------------------------------------------------

function getCategoryServices(category: CategoryKey): string[] {
	return services
		.filter((service) => service[1] === category)
		.map((service) => service[0]);
}

add("electrician", {
	parent: "services",
	nav: "Electrical",
	h1: "Electrician in Pickering & Ajax",
	intro: "Breaker panels, wiring and ceiling fans, with safety first.",
	cards: getCategoryServices("electrician"),
});

add("plumber", {
	parent: "services",
	nav: "Plumbing",
	h1: "Plumber in Pickering & Ajax",
	intro: "Leaks, taps, toilets and sinks looked after.",
	cards: getCategoryServices("plumber"),
});

add("handyman", {
	parent: "services",
	nav: "Handyman",
	h1: "Handyman in Pickering & Ajax",
	intro: "Mounting, assembly, walls, floors and more.",
	cards: getCategoryServices("handyman"),
});

// -----------------------------------------------------------------------------
// Guides
// -----------------------------------------------------------------------------

const guides: readonly GuideDefinition[] = [
	[
		"breaker-keeps-tripping",
		"Why does my breaker keep tripping?",
		"Common causes and what is safe to do.",
		"breaker-panel-repair",
		[
			[
				"Common causes",
				[
					"Too many devices on one circuit",
					"A short circuit or ground fault",
					"A damaged appliance or worn breaker",
				],
			],
			[
				"What is safe to try",
				"Unplug what is on the circuit and reset once. If it trips again, leave it off and get it checked.",
			],
			[
				"When it is an emergency",
				"For smoke, flames or a burning smell, get out and call 911.",
			],
		],
	],
	[
		"water-leak-what-to-do",
		"What to do when a pipe leaks",
		"First steps to limit water damage.",
		"leak-repair",
		[
			[
				"Shut off the water",
				"Close the main valve, often where the water line enters the home.",
			],
			[
				"Stay safe",
				"Do not touch wet outlets or appliances. Switch off power only if you can do it from a dry spot.",
			],
			[
				"Limit the damage",
				"Open a cold tap to drain the line, move belongings and take photos for insurance.",
			],
		],
	],
	[
		"fix-running-toilet",
		"How to stop a running toilet",
		"Simple checks inside the tank.",
		"tap-and-toilet-repair",
		[
			[
				"Check the flapper",
				"Lift the tank lid. If the flapper is warped or not sealing, it likely needs replacing.",
			],
			[
				"Check the chain and float",
				"A tangled chain or a float set too high can keep water flowing.",
			],
			[
				"Still running?",
				"Turn the supply valve behind the toilet clockwise and book a repair.",
			],
		],
	],
	[
		"before-mounting-a-tv",
		"What to check before mounting a TV",
		"Avoid loose brackets and damaged walls.",
		"tv-mounting",
		[
			[
				"The wall",
				"Find the studs and consider what may run behind the wall, such as wires or pipes.",
			],
			["The bracket", "Match its weight rating and screw pattern to your TV."],
			[
				"The height",
				"Aim for the middle of the screen near your eye level when seated.",
			],
		],
	],
];

for (const [slug, nav, intro, relatedService, sections] of guides) {
	add(slug, {
		type: "guide",
		parent: "guides",
		nav,
		h1: nav,
		intro,
		sections,
		cards: [relatedService],
	});
}

// -----------------------------------------------------------------------------
// General pages
// -----------------------------------------------------------------------------

add("services", {
	nav: "Services",
	h1: "Home repair services in Pickering & Ajax",
	intro: "Electrical, plumbing and handyman help from one number.",
	cards: [
		"electrician",
		"plumber",
		"handyman",
		...services.map((service) => service[0]),
	],
});

add("guides", {
	nav: "Guides",
	h1: "Home repair guides",
	intro: "Plain advice for common problems around the house.",
	cards: guides.map((guide) => guide[0]),
});

add("about", {
	type: "AboutPage",
	nav: "About",
	h1: "About Maxx Handyman Service",
	intro: "A local service for repairs and installations.",
	sections: [
		[
			"What we stand for",
			"Your safety is our priority: safe, honest work, done right the first time.",
		],
		[
			"What to expect",
			[
				"A free estimate before work begins",
				"Rates from $65 an hour",
				"24-hour emergency service",
			],
		],
	],
});

add("contact", {
	type: "ContactPage",
	nav: "Contact",
	h1: "Contact Maxx Handyman Service",
	intro: "Message or call for a free estimate.",
	sections: [
		["Where we work", `${where}, and nearby parts of Toronto.`],
		["Hours", "Emergency service is available 24 hours a day."],
	],
});

add("faq", {
	nav: "FAQ",
	h1: "Frequently asked questions",
	intro: "Prices, areas, emergencies and booking.",
	faq: [
		["Which areas do you serve?", `${where}, and nearby parts of Toronto.`],
		[
			"How much does it cost?",
			"Rates start from $65 an hour, and estimates are free.",
		],
		[
			"Do you handle emergencies?",
			"Yes, 24 hours a day. For fire or smoke, call 911 first.",
		],
		[
			"How do I book?",
			"Fill in the form and WhatsApp opens with your message ready to send.",
		],
	],
});

add("", {
	nav: "Home",
	h1: "Friendly home repairs in Pickering, Ajax and Scarborough",
	title: "Electrician & Plumber in Pickering & Ajax | Maxx Handyman",
	intro: "Electrician, plumber and handyman help, with free estimates.",
	cards: ["electrician", "plumber", "handyman"],
	sections: [
		[
			"How it works",
			[
				"Send the details and photos",
				"Get a free estimate",
				"Agree a time and we come to you",
			],
		],
		["Where we work", `${where}, and nearby parts of Toronto.`],
	],
	faq: PAGES.faq.faq,
});
