import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './src/tests/e2e',
  fullyParallel: false,
  retries: 0,
  reporter: 'line',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command:
        "sh -c 'cd ../backend && rm -f e2e.db && DATABASE_URL=sqlite:///./e2e.db poetry run alembic upgrade head && DATABASE_URL=sqlite:///./e2e.db CORS_ORIGINS=http://127.0.0.1:4173 poetry run uvicorn app.main:app --host 127.0.0.1 --port 8000'",
      url: 'http://127.0.0.1:8000/health',
      reuseExistingServer: false,
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 4173',
      url: 'http://127.0.0.1:4173',
      reuseExistingServer: true,
    },
  ],
})
