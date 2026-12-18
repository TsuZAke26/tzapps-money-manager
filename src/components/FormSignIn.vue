<template>
	<Card class="w-full max-w-sm">
		<CardHeader>
			<CardTitle>Login to your account</CardTitle>
			<CardDescription>
				Enter your email below to login to your account
			</CardDescription>
			<CardAction>
				<Button variant="link"> Sign Up </Button>
			</CardAction>
		</CardHeader>
		<CardContent>
			<form id="form-sign-in" @submit="onSubmit">
				<FieldGroup class="gap-4">
					<VeeField v-slot="{ componentField, errors }" name="email">
						<Field :data-invalid="!!errors.length">
							<FieldLabel for="form-sign-in-email">Email</FieldLabel>
							<Input
								id="form-sign-in-email"
								:aria-invalid="!!errors.length"
								placeholder="email@example.com"
								type="email"
								v-bind="componentField"
							/>
							<FieldError
								v-if="errors.length"
								:errors="errors"
								for="form-sign-in-email"
							/>
						</Field>
					</VeeField>
					<VeeField v-slot="{ componentField, errors }" name="password">
						<Field :data-invalid="!!errors.length">
							<FieldLabel for="form-sign-in-password">Password</FieldLabel>
							<Input
								id="form-sign-in-password"
								:aria-invalid="!!errors.length"
								placeholder="Enter your password"
								type="password"
								v-bind="componentField"
							/>
						</Field>
						<FieldError
							v-if="errors.length"
							:errors="errors"
							for="form-sign-in-password"
						/>
					</VeeField>
				</FieldGroup>
			</form>
		</CardContent>
		<CardFooter class="flex flex-col gap-2">
			<Button class="w-full" type="submit" form="form-sign-in"> Login </Button>
		</CardFooter>
	</Card>
</template>

<script setup lang="ts">
import { supabase } from '@/lib/supabase/clients';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	Field,
	FieldGroup,
	FieldLabel,
	FieldError,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { useForm, Field as VeeField } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';

const formSchema = toTypedSchema(
	z.object({
		email: z.email({ message: 'Invalid email address' }),
		password: z
			.string()
			.min(10, { message: 'Password must be at least 10 characters' }),
	})
);

const { handleSubmit } = useForm({
	validationSchema: formSchema,
	initialValues: {
		email: '',
		password: '',
	},
});

const onSubmit = handleSubmit(async (values) => {
	try {
		const { error: signInError } =
			await supabase.auth.signInWithPassword(values);

		if (signInError) {
			throw signInError;
		}
	} catch (error) {
		console.error('Error logging in:', error);
	}
});
</script>

<style scoped></style>
