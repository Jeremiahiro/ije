/** ISO 3166-1 alpha-2 codes Vercel uses when the country cannot be resolved. */
const UNKNOWN_COUNTRY_CODES = new Set(["XX", "T1"]);

const COUNTRY_HEADER_NAMES = [
	"x-vercel-ip-country",
	"cf-ipcountry",
] as const;

export type RegistryView = "nigeria" | "zola" | "both";

const normalizeCountryCode = (value: string | null): string | null => {
	if (!value) return null;
	const code = value.trim().toUpperCase();
	if (!/^[A-Z]{2}$/.test(code) || UNKNOWN_COUNTRY_CODES.has(code)) {
		return null;
	}
	return code;
};

/**
 * Reads the visitor country from hosting geo headers.
 * Vercel sets `x-vercel-ip-country` on each request to this site.
 */
export const visitorCountryFromHeaders = (headers: Headers): string | null => {
	for (const name of COUNTRY_HEADER_NAMES) {
		const country = normalizeCountryCode(headers.get(name));
		if (country) return country;
	}
	return null;
};

/**
 * Nigeria sees bank details, other known countries keep Zola,
 * and an unknown country shows both so Nigerian guests can still give.
 */
export const registryViewForCountry = (
	country: string | null,
): RegistryView => {
	if (country === "NG") return "nigeria";
	if (country) return "zola";
	return "both";
};

export const registryViewFromHeaders = (headers: Headers): RegistryView =>
	registryViewForCountry(visitorCountryFromHeaders(headers));
