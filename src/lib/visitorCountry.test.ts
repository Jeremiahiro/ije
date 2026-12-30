import { describe, expect, it } from "vitest";
import {
	registryViewForCountry,
	registryViewFromHeaders,
	visitorCountryFromHeaders,
} from "./visitorCountry";

const headers = (init: Record<string, string> = {}): Headers =>
	new Headers(init);

describe("visitorCountryFromHeaders", () => {
	it("reads the Vercel country header", () => {
		expect(
			visitorCountryFromHeaders(headers({ "x-vercel-ip-country": "NG" })),
		).toBe("NG");
	});

	it("normalizes lowercase country codes", () => {
		expect(
			visitorCountryFromHeaders(headers({ "x-vercel-ip-country": "ng" })),
		).toBe("NG");
	});

	it("falls back to Cloudflare when Vercel is absent", () => {
		expect(
			visitorCountryFromHeaders(headers({ "cf-ipcountry": "GB" })),
		).toBe("GB");
	});

	it("treats unknown or malformed values as missing", () => {
		expect(
			visitorCountryFromHeaders(headers({ "x-vercel-ip-country": "XX" })),
		).toBeNull();
		expect(
			visitorCountryFromHeaders(headers({ "x-vercel-ip-country": "T1" })),
		).toBeNull();
		expect(
			visitorCountryFromHeaders(headers({ "x-vercel-ip-country": "NGA" })),
		).toBeNull();
		expect(visitorCountryFromHeaders(headers())).toBeNull();
	});
});

describe("registryViewForCountry", () => {
	it("shows bank details in Nigeria", () => {
		expect(registryViewForCountry("NG")).toBe("nigeria");
	});

	it("keeps Zola for other known countries", () => {
		expect(registryViewForCountry("US")).toBe("zola");
		expect(registryViewForCountry("GB")).toBe("zola");
	});

	it("shows both when the country is unknown", () => {
		expect(registryViewForCountry(null)).toBe("both");
	});
});

describe("registryViewFromHeaders", () => {
	it("maps request headers to the registry view", () => {
		expect(
			registryViewFromHeaders(headers({ "x-vercel-ip-country": "NG" })),
		).toBe("nigeria");
		expect(
			registryViewFromHeaders(headers({ "x-vercel-ip-country": "US" })),
		).toBe("zola");
		expect(registryViewFromHeaders(headers())).toBe("both");
	});
});
