/** Registry destinations and page copy */

export const zolaRegistryHref =
	"https://www.zola.com/wedding/jeremiahandjane2026/registry";

/** Unique slug for the Zola embed widget (`data-registry-key`) */
export const zolaRegistryKey = "jeremiahandjane2026";

export const registryPageHref = "/registry";

/** Nigerian bank transfer details for guests who cannot use Zola. */
export const nigeriaBankAccount = {
	bank: "Guaranty Trust Bank (GTBank)",
	name: "Iromaka Jeremiah Favour",
	number: "0142541075",
} as const;

/** Optional open-amount links (Wise, Stripe Payment Link). Empty until ready. */
export type ContributionLink = {
	label: string;
	href: string;
};

export const contributionLinks: ContributionLink[] = [];
