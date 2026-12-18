import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { signInWithPassword } = vi.hoisted(() => ({
	signInWithPassword: vi.fn(),
}));

vi.mock('@/lib/supabase/clients', () => ({
	supabase: {
		auth: {
			signInWithPassword,
		},
	},
}));

import FormSignIn from '../src/components/FormSignIn.vue';

describe('FormSignIn validation', () => {
	beforeEach(() => {
		signInWithPassword.mockReset();
		signInWithPassword.mockResolvedValue({ error: null });
	});

	async function submit(email: string, password: string) {
		const wrapper = mount(FormSignIn);

		await wrapper.get('#form-sign-in-email').setValue(email);
		await wrapper.get('#form-sign-in-password').setValue(password);
		await flushPromises();

		await wrapper.get('#form-sign-in').trigger('submit');
		await flushPromises();
		// Allow async schema validation to finish.
		await new Promise((resolve) => setTimeout(resolve, 20));

		return wrapper;
	}

	it('submits valid credentials', async () => {
		const wrapper = await submit('person@example.com', 'password1!');

		expect(signInWithPassword).toHaveBeenCalledWith({
			email: 'person@example.com',
			password: 'password1!',
		});
	});

	it('accepts a password at the 10-character minimum', async () => {
		await submit('person@example.com', 'pass1234!?');

		expect(signInWithPassword).toHaveBeenCalled();
	});

	it('rejects a password shorter than 10 characters', async () => {
		const wrapper = await submit('person@example.com', 'pass123!?');

		expect(signInWithPassword).not.toHaveBeenCalled();
		expect(wrapper.text()).toContain('Password must be at least 10 characters');
	});

	it('rejects an invalid email', async () => {
		const wrapper = await submit('invalid-email', 'password1!');

		expect(signInWithPassword).not.toHaveBeenCalled();
		expect(wrapper.text()).toContain('Invalid email address');
	});

	it('reports both errors when both fields are invalid', async () => {
		const wrapper = await submit('invalid-email', 'short');

		expect(signInWithPassword).not.toHaveBeenCalled();
		expect(wrapper.text()).toContain('Invalid email address');
		expect(wrapper.text()).toContain('Password must be at least 10 characters');
	});
});
