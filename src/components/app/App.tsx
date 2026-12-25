import { Link } from "@tanstack/react-router";
import { type FormEvent, type ReactNode, useState } from "react";
import { CATS, PAGES } from "../../data/content";
import s from "../../data/site";

type PageKey = keyof typeof PAGES;
type PageData = (typeof PAGES)[PageKey];

type AppProps = {
	page?: PageKey;
};

type QuoteProps = {
	preset: string;
};

type LinkItemProps = {
	page: PageKey;
	currentPage: PageKey;
	onNavigate?: () => void;
};

type PageLinkProps = {
	page: PageKey;
	children: ReactNode;
	className?: string;
	onClick?: () => void;
	"aria-current"?: "page";
};

type SectionBody = NonNullable<PageData["sections"]>[number][1];

const MAIN_NAV_ITEMS = [
	"services",
	"electrician",
	"plumber",
	"handyman",
	"guides",
	"about",
	"contact",
] as const satisfies readonly PageKey[];

const FOOTER_MORE_ITEMS = [
	"guides",
	"faq",
	"about",
	"contact",
] as const satisfies readonly PageKey[];

const CATEGORIES = Object.entries(CATS) as [PageKey, string][];

const tel = `tel:+${s.wa}`;

const wa = (message: string) =>
	`https://wa.me/${s.wa}?text=${encodeURIComponent(message)}`;

const linkClasses =
	"rounded-full px-3 py-1.5 text-[var(--muted)] no-underline transition-colors hover:bg-[var(--soft)] hover:text-[var(--ink)] aria-[current=page]:bg-[var(--soft)] aria-[current=page]:text-[var(--ink)]";

const buttonClasses =
	"inline-block cursor-pointer rounded-full border-2 border-[var(--button-bg)] bg-[var(--button-bg)] px-5 py-2.5 text-center font-[Figtree,system-ui,sans-serif] text-base font-extrabold text-[var(--button-text)] no-underline transition-colors hover:border-[var(--button-hover)] hover:bg-[var(--button-hover)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--brand)]";

// -----------------------------------------------------------------------------
// Navigation
// -----------------------------------------------------------------------------

function PageLink({ page, children, className = "", ...props }: PageLinkProps) {
	if (!page) {
		return (
			<Link to="/" className={className} {...props}>
				{children}
			</Link>
		);
	}

	return (
		<Link to="/$slug" params={{ slug: page }} className={className} {...props}>
			{children}
		</Link>
	);
}

function LinkItem({ page, currentPage, onNavigate }: LinkItemProps) {
	return (
		<PageLink
			page={page}
			className={linkClasses}
			aria-current={currentPage === page ? "page" : undefined}
			onClick={onNavigate}
		>
			{PAGES[page].nav}
		</PageLink>
	);
}

function ThemeSwitch() {
	const [night, setNight] = useState(() => {
		if (typeof document === "undefined") {
			return false;
		}

		const theme = document.documentElement.dataset.theme;

		if (theme) {
			return theme === "dark";
		}

		try {
			const savedTheme = localStorage.getItem("theme");

			if (savedTheme) {
				return savedTheme === "dark";
			}
		} catch {
			// Fall back to the system preference.
		}

		return window.matchMedia("(prefers-color-scheme: dark)").matches;
	});

	const [pulls, setPulls] = useState(0);

	function flipTheme() {
		const theme = night ? "light" : "dark";

		document.documentElement.dataset.theme = theme;

		try {
			localStorage.setItem("theme", theme);
		} catch {
			// Theme switching still works without local storage.
		}

		setNight(theme === "dark");
		setPulls((previous) => previous + 1);
	}

	return (
		<button
			type="button"
			className="my-[-0.9rem] ml-auto mr-2 flex h-[72px] w-12 cursor-pointer items-start self-start border-0 bg-transparent p-0 text-[var(--ink)] lg:order-3 lg:my-0 lg:ml-2 lg:mr-0"
			role="switch"
			aria-checked={night}
			aria-label="Dark mode"
			title="Pull to switch the lights"
			onClick={flipTheme}
		>
			<svg
				key={pulls}
				viewBox="0 0 48 72"
				width="48"
				height="72"
				className="block overflow-visible"
				aria-hidden="true"
			>
				<path d="M24 0v18" stroke="currentColor" strokeWidth="2" />

				<g
					key={pulls}
					className={pulls ? "origin-top animate-[pull_0.4s_ease-out]" : ""}
				>
					<path d="M34 18v40" stroke="currentColor" strokeWidth="2" />
					<circle cx="34" cy="62" r="5" fill="#ff8a1f" />
				</g>

				<circle
					cx="24"
					cy="39"
					r="13"
					className={
						night
							? "fill-[#2c3562] stroke-[#9db0ff] stroke-2"
							: "fill-[#ffd43b] stroke-[#f59f00] stroke-2 drop-shadow-[0_0_9px_#ffc61a]"
					}
				/>

				<rect x="17" y="16" width="20" height="11" rx="3" fill="#7b86ad" />

				<path
					d="M18 37l3 6 3-6 3 6 3-6"
					fill="none"
					stroke={night ? "#9db0ff" : "#0d1533"}
					strokeWidth="2"
				/>
			</svg>
		</button>
	);
}

function Header({ currentPage }: { currentPage: PageKey }) {
	const [open, setOpen] = useState(false);

	const closeMenu = () => setOpen(false);

	return (
		<>
			<a
				href="#main"
				className="absolute -left-[999px] z-50 bg-[var(--card)] p-2 focus:left-4 focus:top-4"
			>
				Skip to content
			</a>

			<header className="sticky top-0 z-10 border-b-4 border-[var(--brand)] bg-[var(--bg)]">
				<div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between px-5 py-3">
					<PageLink
						page=""
						className="text-xl font-bold text-[var(--ink)] no-underline"
					>
						Maxx <span className="text-[var(--brand)]">Handyman</span>
					</PageLink>

					<ThemeSwitch />

					<button
						type="button"
						className="rounded-full bg-[var(--soft)] px-4 py-1.5 text-[var(--ink)] lg:hidden"
						aria-expanded={open}
						aria-controls="menu"
						onClick={() => setOpen((previous) => !previous)}
					>
						{open ? "Close" : "Menu"}
					</button>

					<nav
						id="menu"
						aria-label="Main"
						className={`${open ? "flex" : "hidden"} w-full flex-col items-stretch gap-1 pt-3 text-sm lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0`}
					>
						{MAIN_NAV_ITEMS.map((page) => (
							<LinkItem
								key={page}
								page={page}
								currentPage={currentPage}
								onNavigate={closeMenu}
							/>
						))}
						{/*biome-ignore lint/a11y/useValidAnchor: I need anchor*/}
						<a
							className={`${buttonClasses} mt-2 lg:mt-0`}
							href="#quote"
							onClick={closeMenu}
						>
							Free estimate
						</a>
					</nav>
				</div>
			</header>
		</>
	);
}

// -----------------------------------------------------------------------------
// Hero
// -----------------------------------------------------------------------------

function Breadcrumb({ page, data }: { page: PageKey; data: PageData }) {
	if (!page) {
		return null;
	}

	return (
		<nav className="mb-3 text-sm text-white" aria-label="Breadcrumb">
			<PageLink page="" className="text-white underline">
				Home
			</PageLink>

			{data.parent && (
				<>
					{" / "}
					<PageLink page={data.parent} className="text-white underline">
						{PAGES[data.parent].nav}
					</PageLink>
				</>
			)}

			{" / "}
			<span>{data.nav}</span>
		</nav>
	);
}

function Hero({ page, data }: { page: PageKey; data: PageData }) {
	return (
		<div className="bg-[var(--hero-bg)] text-[var(--hero-text)]">
			<div
				className={`mx-auto max-w-[1000px] px-5 py-12 ${
					page ? "" : "grid items-center gap-8 md:grid-cols-[1.5fr_1fr]"
				}`}
			>
				<div>
					<Breadcrumb page={page} data={data} />

					<h1 className="my-2 text-balance text-[clamp(2.3rem,6vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.02em]">
						{data.h1}
					</h1>

					<p className="text-xl text-white">{data.intro}</p>

					<p className="mt-5 flex flex-wrap gap-3">
						<a className={buttonClasses} href="#quote">
							Get a free estimate
						</a>

						<a
							className="rounded-full border-2 border-[var(--button-bg)] px-5 py-2.5 text-center font-bold text-white no-underline transition-colors hover:border-[var(--button-hover)] hover:bg-[var(--button-hover)]"
							href={tel}
						>
							Call {s.phone}
						</a>
					</p>

					{s.licence && <p>ECRA/ESA licence {s.licence}</p>}
				</div>

				{!page && (
					<img
						src="/owner.jpg"
						width="404"
						height="731"
						alt={`${s.name} tradesperson beside a rolling tool box`}
						className="mx-auto h-auto w-full max-w-[300px] justify-self-center rounded-[28px] border-8 border-[#ff8a1f]"
					/>
				)}
			</div>
		</div>
	);
}

// -----------------------------------------------------------------------------
// Facts
// -----------------------------------------------------------------------------

function Facts() {
	const facts = [
		["24/7", "Emergency service"],
		["Free", "Estimates"],
		[`$${s.rate}`, "Hourly rate starts at"],
		[String(s.areas.length), "Towns served"],
	];

	return (
		<ul className="mx-auto grid max-w-[1000px] list-none grid-cols-2 gap-3 px-5 py-5 md:grid-cols-4">
			{facts.map(([value, description]) => (
				<li
					key={description}
					className="rounded-2xl border-2 border-[var(--line)] border-b-[8px] border-b-[#ff8a1f] bg-[var(--card)] px-2 py-4 text-center leading-tight font-semibold"
				>
					<b className="block text-[2.1rem] font-extrabold text-[var(--brand)]">
						{value}
					</b>
					{description}
				</li>
			))}
		</ul>
	);
}

// -----------------------------------------------------------------------------
// Page sections
// -----------------------------------------------------------------------------

function SectionHeading({ children }: { children: ReactNode }) {
	return (
		<h2 className="mb-6 mt-0 text-[1.9rem] font-extrabold tracking-[-0.02em]">
			{children}
			<span className="mt-2 block h-1.5 w-14 rounded-full bg-[#ff8a1f]" />
		</h2>
	);
}

function ContentSection({
	heading,
	body,
}: {
	heading: string;
	body: SectionBody;
}) {
	const isList = typeof body !== "string";
	const isSteps = heading === "How it works";
	const isTowns = heading === "Where we work";

	const Tag = isSteps ? "ol" : "ul";

	return (
		<section className={isTowns ? "bg-[#1f3fd1] text-white" : "bg-transparent"}>
			<div className="mx-auto max-w-[1000px] px-5 py-11">
				<SectionHeading>{heading}</SectionHeading>

				{isList ? (
					<Tag className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
						{body.map((item, index) => (
							<li
								key={item}
								className="relative rounded-2xl border-2 border-[var(--line)] bg-[var(--card)] p-5 font-semibold text-[var(--ink)]"
							>
								<span
									className={`mb-3 grid size-10 place-items-center rounded-full text-xl font-extrabold ${
										isSteps
											? "bg-[#ff8a1f] text-[#0d1533]"
											: "bg-[#1f3fd1] text-white"
									}`}
								>
									{isSteps ? index + 1 : "✓"}
								</span>
								{item}
							</li>
						))}
					</Tag>
				) : (
					<p className="m-0 rounded-2xl border-2 border-[var(--line)] border-l-[10px] border-l-[#ff8a1f] bg-[var(--card)] px-5 py-5 text-lg text-[var(--ink)]">
						{body}
					</p>
				)}

				{isTowns && <TownLinks />}
			</div>
		</section>
	);
}

function TownLinks() {
	return (
		<p className="flex flex-wrap gap-3">
			{s.areas.map((town) => (
				<a
					key={town}
					href={wa(`Hi, I need help with a job in ${town}.`)}
					target="_blank"
					rel="noreferrer"
					className="rounded-full bg-[#ff8a1f] px-5 py-3 font-extrabold text-[#0d1533] no-underline hover:brightness-95"
				>
					Get a quote in {town}
				</a>
			))}
		</p>
	);
}

function RelatedCards({ page, data }: { page: PageKey; data: PageData }) {
	if (!data.cards) {
		return null;
	}

	const heading = data.type
		? "Related services"
		: page === "guides"
			? "All guides"
			: "Explore our services";

	return (
		<section>
			<div className="mx-auto max-w-[1000px] px-5 py-11">
				<SectionHeading>{heading}</SectionHeading>

				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-4">
					{data.cards.map((cardPage) => (
						<PageLink
							key={cardPage}
							page={cardPage}
							className="rounded-2xl border-2 border-[var(--line)] border-t-[8px] border-t-[var(--brand)] bg-[var(--card)] p-5 text-[var(--ink)] no-underline transition-colors hover:bg-[var(--soft)]"
						>
							<h3 className="text-lg font-semibold">{PAGES[cardPage].nav}</h3>

							<p className="mt-2 text-[var(--muted)]">
								{PAGES[cardPage].intro}
							</p>

							<span className="mt-4 block font-extrabold text-[var(--brand)]">
								View details →
							</span>
						</PageLink>
					))}
				</div>
			</div>
		</section>
	);
}

function PageSections({ page, data }: { page: PageKey; data: PageData }) {
	const sections = data.sections?.map(([heading, body]) => (
		<ContentSection key={heading} heading={heading} body={body} />
	));

	const cards = <RelatedCards page={page} data={data} />;

	return page ? (
		<>
			{sections}
			{cards}
		</>
	) : (
		<>
			{cards}
			{sections}
		</>
	);
}

// -----------------------------------------------------------------------------
// FAQ
// -----------------------------------------------------------------------------

function FAQ({ items }: { items: NonNullable<PageData["faq"]> }) {
	return (
		<section>
			<div className="mx-auto max-w-[1000px] px-5 py-11">
				<SectionHeading>Common questions</SectionHeading>

				<div className="space-y-3">
					{items.map(([question, answer]) => (
						<details
							key={question}
							className="rounded-2xl border-2 border-[var(--line)] bg-[var(--card)] p-4 text-[var(--ink)] open:border-[var(--brand)]"
						>
							<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold marker:content-none">
								{question}
								<span className="text-2xl text-[var(--brand)]">+</span>
							</summary>

							<p className="mt-3">{answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

// -----------------------------------------------------------------------------
// Quote form
// -----------------------------------------------------------------------------

function ServiceOptions() {
	return (
		<>
			{CATEGORIES.map(([category, label]) => (
				<optgroup key={category} label={label}>
					{PAGES[category].cards?.map((page) => (
						<option key={page} value={PAGES[page].nav}>
							{PAGES[page].nav}
						</option>
					))}
				</optgroup>
			))}

			<option>Something else</option>
		</>
	);
}

const fieldClasses =
	"w-full rounded-xl border border-[#7d9290] bg-[var(--card)] px-3 py-2.5 font-[inherit] text-[var(--ink)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]";

function QuoteForm({ preset }: QuoteProps) {
	const [link, setLink] = useState("");

	function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);

		const name = String(formData.get("name") ?? "");
		const service = String(formData.get("service") ?? "");
		const area = String(formData.get("area") ?? "");
		const urgent = formData.has("urgent");
		const details = String(formData.get("text") ?? "");

		const message = [
			`Hi ${s.name}, I'd like a free estimate.`,
			"",
			`Name: ${name}`,
			`Service: ${service}`,
			`Area: ${area}`,
			`Urgent: ${urgent ? "Yes" : "No"}`,
			`Details: ${details}`,
		].join("\n");

		const whatsappUrl = wa(message);

		setLink(whatsappUrl);
		window.open(whatsappUrl, "_blank", "noopener,noreferrer");
	}

	return (
		<form
			onSubmit={send}
			action={`https://wa.me/${s.wa}`}
			className="grid gap-4"
		>
			<label className="grid gap-1">
				<span>Your name</span>
				<input
					className={fieldClasses}
					name="name"
					autoComplete="name"
					required
				/>
			</label>

			<label className="grid gap-1">
				<span>Service</span>
				<select
					className={fieldClasses}
					name="service"
					required
					defaultValue={preset}
				>
					<option value="" disabled>
						Choose a service
					</option>

					<ServiceOptions />
				</select>
			</label>

			<label className="grid gap-1">
				<span>Town or neighbourhood</span>
				<input
					className={fieldClasses}
					name="area"
					autoComplete="address-level2"
					required
				/>
			</label>

			<label className="grid gap-1">
				<span>What needs doing?</span>
				<textarea className={fieldClasses} name="text" rows={4} required />
			</label>

			<label className="flex items-center gap-2">
				<input type="checkbox" name="urgent" />
				This is urgent
			</label>

			<button type="submit" className={`${buttonClasses} w-full`}>
				Continue to WhatsApp
			</button>

			<output aria-live="polite" className="text-sm">
				{link && (
					<>
						WhatsApp didn't open?{" "}
						<a
							href={link}
							target="_blank"
							rel="noreferrer"
							className="text-[var(--brand)] underline"
						>
							Open your message
						</a>
					</>
				)}
			</output>
		</form>
	);
}

function QuoteSection({ page, data }: { page: PageKey; data: PageData }) {
	return (
		<section id="quote" className="bg-[#1f3fd1] text-white">
			<div className="mx-auto max-w-[640px] px-5 py-11">
				<SectionHeading>Get your free estimate</SectionHeading>

				<p className="mb-6">
					Your message opens in WhatsApp, ready to send. You can add photos
					there.
				</p>

				<div className="rounded-2xl border-t-[10px] border-t-[#ff8a1f] bg-[var(--card)] p-5 text-[var(--ink)] shadow-xl sm:p-6">
					<QuoteForm
						key={page}
						preset={data.type === "service" ? data.nav : ""}
					/>
				</div>
			</div>
		</section>
	);
}

// -----------------------------------------------------------------------------
// Footer
// -----------------------------------------------------------------------------

function FooterNavigation({ currentPage }: { currentPage: PageKey }) {
	return (
		<div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-6 px-5 py-8">
			{CATEGORIES.map(([category, label]) => (
				<nav
					key={category}
					aria-label={label}
					className="flex flex-col gap-1 break-words"
				>
					<b className="mb-2">
						<LinkItem page={category} currentPage={currentPage} />
					</b>

					{PAGES[category].cards?.map((page) => (
						<LinkItem key={page} page={page} currentPage={currentPage} />
					))}
				</nav>
			))}

			<nav aria-label="More" className="flex flex-col gap-1 break-words">
				<b className="mb-2">More</b>

				{FOOTER_MORE_ITEMS.map((page) => (
					<LinkItem key={page} page={page} currentPage={currentPage} />
				))}

				<a
					href={`mailto:${s.email}`}
					className="px-3 py-1.5 text-white no-underline"
				>
					{s.email}
				</a>
			</nav>
		</div>
	);
}

function Footer({ currentPage }: { currentPage: PageKey }) {
	return (
		<footer className="bg-[#0d1533] text-white">
			<FooterNavigation currentPage={currentPage} />

			<p className="mx-auto max-w-[1000px] px-5 pb-6 text-sm text-[#b8c0e0]">
				{s.name}. Serving {s.areas.join(", ")}.
			</p>
		</footer>
	);
}

// -----------------------------------------------------------------------------
// Mobile action bar
// -----------------------------------------------------------------------------

function MobileBar() {
	return (
		<div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-[1fr_2fr] gap-2 border-t border-white/10 bg-[#0d1533] px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] lg:hidden">
			<a
				className="rounded-full border-2 border-[var(--button-secondary-border)] bg-[var(--button-secondary-bg)] px-5 py-2.5 text-center font-bold text-[var(--button-secondary-text)] no-underline"
				href={tel}
			>
				Call
			</a>

			<a
				className={buttonClasses}
				href={wa("Hi, can I get a free estimate?")}
				target="_blank"
				rel="noreferrer"
			>
				WhatsApp
			</a>
		</div>
	);
}

// -----------------------------------------------------------------------------
// App
// -----------------------------------------------------------------------------

export default function App({ page = "" as PageKey }: AppProps) {
	const data = PAGES[page];

	return (
		<div className="min-h-screen bg-[var(--bg)] pt-[env(safe-area-inset-top,0px)] pb-[calc(5rem+env(safe-area-inset-bottom,0px))] font-[Figtree,system-ui,sans-serif] text-[1.05rem] leading-[1.7] text-[var(--ink)] lg:pb-0">
			<Header currentPage={page} />

			<main
				id="main"
				className="[&>section:nth-of-type(even)]:bg-[var(--soft)]"
			>
				<Hero page={page} data={data} />

				<Facts />

				<PageSections page={page} data={data} />

				{data.faq && <FAQ items={data.faq} />}

				<QuoteSection page={page} data={data} />
			</main>

			<Footer currentPage={page} />

			<MobileBar />
		</div>
	);
}
