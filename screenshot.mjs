// Usage: node screenshot.mjs <url> [label] [width] [height]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const [url = 'http://localhost:3000', label, w = '1440', h = '5200'] = process.argv.slice(2);
const dir = join(process.cwd(), 'temporary screenshots');
if (!existsSync(dir)) mkdirSync(dir);
const n = readdirSync(dir).filter(f => /^screenshot-\d+/.test(f)).length + 1;
const out = join(dir, `screenshot-${n}${label ? '-' + label : ''}.png`);
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${w},${h}`, '--virtual-time-budget=6000', `--screenshot=${out}`, url], { stdio: 'ignore' });
console.log(out);
