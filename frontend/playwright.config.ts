import type { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
	webServer: {
		command: 'npm run build && npm run preview',
		port: 4173,
		// so that the build doesn't need .env and the tests never use the live backend
		env: { PUBLIC_BACKEND_URL: 'http://localhost:8080' }
	},
	testDir: 'tests',
	testMatch: /(.+\.)?(test|spec)\.[jt]s/
};

export default config;
