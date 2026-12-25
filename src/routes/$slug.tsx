import { createFileRoute, notFound } from "@tanstack/react-router";
import App from "#/components/app/App";
import { PAGES } from "#/data/content";

export const Route = createFileRoute("/$slug")({
	loader: ({ params }) => {
		const page = params.slug;

		if (!Object.hasOwn(PAGES, page)) {
			throw notFound();
		}

		return { page };
	},
	component: SlugPage,
});

function SlugPage() {
	const { page } = Route.useLoaderData();

	return <App page={page} />;
}
