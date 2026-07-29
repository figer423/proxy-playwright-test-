import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './',
  timeout: 30000,
  use: {
    proxy: {
      server: process.env.PROXY_SERVER || 'http://residential.scrapingant.com:8080',
      username: process.env.PROXY_USERNAME || 'cd6255a98b8242e38ddb867e1937b017',
      password: process.env.PROXY_PASSWORD || '',
    },
  },
});
