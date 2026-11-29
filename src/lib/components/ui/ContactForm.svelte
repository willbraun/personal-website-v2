<script lang="ts">
	import { FORM_ENDPOINT, submitContactForm } from '$lib/utils/contact';
	import Paragraph from './Paragraph.svelte';
	import PrimaryButton from './PrimaryButton.svelte';

	let status = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');
	let fieldErrors = $state<Record<string, string>>({});
	let formError = $state('');

	const handleSubmit = async (event: SubmitEvent): Promise<void> => {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		status = 'submitting';
		fieldErrors = {};
		formError = '';

		const result = await submitContactForm(new FormData(form));
		if (result.ok) {
			form.reset();
			status = 'success';
		} else {
			fieldErrors = result.fieldErrors;
			formError = result.formError;
			status = 'error';
		}
	};

	const labelClass = 'mt-2 text-[1.1rem] text-accent';
	const fieldClass =
		'w-full rounded-lg border border-accent bg-transparent px-[0.6rem] py-2 text-[1.1rem] text-accent aria-invalid:border-error';
	const errorClass = 'text-[0.95rem] text-error';
</script>

{#if status === 'success'}
	<Paragraph class="font-extrabold" role="status">
		Thanks for reaching out! I'll get back to you soon.
	</Paragraph>
{:else}
	<form
		class="mb-4 flex w-full max-w-lg flex-col gap-2"
		action={FORM_ENDPOINT}
		method="POST"
		onsubmit={handleSubmit}
	>
		<label class={labelClass} for="contact-email">Your email</label>
		<input
			id="contact-email"
			class={fieldClass}
			type="email"
			name="email"
			required
			aria-invalid={fieldErrors.email ? 'true' : undefined}
		/>
		{#if fieldErrors.email}<span class={errorClass}>{fieldErrors.email}</span>{/if}

		<label class={labelClass} for="contact-message">Message</label>
		<textarea
			id="contact-message"
			class={fieldClass}
			name="message"
			rows="5"
			required
			aria-invalid={fieldErrors.message ? 'true' : undefined}></textarea>
		{#if fieldErrors.message}<span class={errorClass}>{fieldErrors.message}</span>{/if}

		<!-- Honeypot field for Formspree spam filtering -->
		<input
			class="absolute -left-[9999px] size-0 opacity-0"
			type="text"
			name="_gotcha"
			tabindex="-1"
			autocomplete="off"
			aria-hidden="true"
		/>

		{#if formError}<p class={errorClass} role="alert">{formError}</p>{/if}

		<PrimaryButton
			class="mt-4 self-start"
			type="submit"
			label={status === 'submitting' ? 'Sending...' : 'Send Message'}
			disabled={status === 'submitting'}
		/>
	</form>
{/if}
