// dataLayer push shared by every script that sends events. See ANALYTICS.md for the full spec.
//
// Every event is pushed as { event, ...params }, then the same keys are pushed again as
// undefined, so a parameter from one event never leaks into the next one in GTM's data model.

type Params = Record<string, string | number | undefined>;

declare global {
	interface Window {
		dataLayer: Record<string, unknown>[];
	}
}

export function track(event: string, params: Params = {}) {
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ event, ...params });
	const reset: Record<string, undefined> = {};
	for (const key of Object.keys(params)) reset[key] = undefined;
	window.dataLayer.push(reset);
}
