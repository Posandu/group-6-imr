import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DB_URL: {
		description: 'SQL Server connection string'
	},
	SESSION_SECRET: {
		description: 'Random string (32+ chars) used to sign the login cookie',
		schema: (value) => {
			if (!value || value.length < 32)
				throw new Error('SESSION_SECRET must be at least 32 characters');
			return value;
		}
	}
});
