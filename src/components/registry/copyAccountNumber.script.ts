const COPIED_MS = 2200;

const copyWithFallback = (value: string): boolean => {
	const field = document.createElement("textarea");
	field.value = value;
	field.setAttribute("readonly", "");
	field.setAttribute("aria-hidden", "true");
	field.style.position = "fixed";
	field.style.top = "0";
	field.style.left = "0";
	field.style.width = "1px";
	field.style.height = "1px";
	field.style.opacity = "0";
	document.body.appendChild(field);
	field.focus();
	field.select();
	field.setSelectionRange(0, value.length);

	let copied = false;
	try {
		copied = document.execCommand("copy");
	} catch {
		copied = false;
	}

	document.body.removeChild(field);
	return copied;
};

const copyText = async (value: string): Promise<boolean> => {
	if (navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(value);
			return true;
		} catch {
			return copyWithFallback(value);
		}
	}

	return copyWithFallback(value);
};

export const initCopyAccountNumber = (): void => {
	const buttons = document.querySelectorAll<HTMLButtonElement>(
		"[data-copy-account]",
	);

	buttons.forEach((button) => {
		const value = button.dataset.copyAccount?.trim() ?? "";
		const label = button.querySelector<HTMLElement>("[data-copy-label]");
		const status = button
			.closest("[data-copy-root]")
			?.querySelector<HTMLElement>("[data-copy-status]");
		if (!value || !label) return;

		const idleLabel = label.textContent ?? "Copy";
		let resetTimer = 0;

		button.addEventListener("click", async () => {
			const copied = await copyText(value);
			window.clearTimeout(resetTimer);

			if (!copied) {
				label.textContent = "Copy failed";
				if (status) status.textContent = "Could not copy the account number.";
				resetTimer = window.setTimeout(() => {
					label.textContent = idleLabel;
					if (status) status.textContent = "";
				}, COPIED_MS);
				return;
			}

			button.dataset.copied = "";
			label.textContent = "Copied";
			button.setAttribute("aria-label", "Account number copied");
			if (status) status.textContent = "Account number copied.";

			resetTimer = window.setTimeout(() => {
				delete button.dataset.copied;
				label.textContent = idleLabel;
				button.setAttribute("aria-label", "Copy account number");
				if (status) status.textContent = "";
			}, COPIED_MS);
		});
	});
};
