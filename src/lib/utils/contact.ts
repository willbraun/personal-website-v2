export const FORM_ENDPOINT = 'https://formspree.io/f/xoeddryy';

export type ContactResult =
	{ ok: true } | { ok: false; fieldErrors: Record<string, string>; formError: string };

interface FormspreeError {
	field?: string;
	message: string;
}

export const submitContactForm = async (
	data: FormData,
	fetchFn: typeof fetch = fetch
): Promise<ContactResult> => {
	try {
		const response = await fetchFn(FORM_ENDPOINT, {
			method: 'POST',
			body: data,
			headers: { Accept: 'application/json' }
		});

		if (response.ok) return { ok: true };

		const body = await response.json().catch(() => ({}));
		const errors: FormspreeError[] = body.errors ?? [];
		const fieldErrors: Record<string, string> = {};
		let formError = '';
		for (const error of errors) {
			if (error.field) {
				fieldErrors[error.field] = error.message;
			} else {
				formError = error.message;
			}
		}
		if (!errors.length) formError = 'Something went wrong. Please try again.';
		return { ok: false, fieldErrors, formError };
	} catch {
		return {
			ok: false,
			fieldErrors: {},
			formError: 'Could not send your message. Please check your connection and try again.'
		};
	}
};
