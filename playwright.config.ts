import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
const brave='/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
export default defineConfig({
 testDir:'./tests/browser',timeout:30_000,fullyParallel:true,workers:2,reporter:'list',
 use:{baseURL:'http://127.0.0.1:3000',headless:true,viewport:{width:1440,height:1000},reducedMotion:'reduce',launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||(existsSync(brave)?brave:undefined)},trace:'retain-on-failure'},
 webServer:{command:'npm run dev',url:'http://127.0.0.1:3000',reuseExistingServer:!process.env.CI,timeout:60_000},
});
