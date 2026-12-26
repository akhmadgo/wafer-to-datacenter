// Starts Chrome for the tests and screenshots. Set CHROME to its path if it is not found.
const fs = require('fs'), puppeteer = require('puppeteer-core');
const paths = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'];
exports.launch = () => { const executablePath = paths.find(p => p && fs.existsSync(p)); if (!executablePath) throw new Error('Chrome not found: set CHROME to its path'); return puppeteer.launch({ executablePath, headless: true, timeout: 120000, args: process.platform === 'darwin' ? ['--use-angle=metal'] : [] }) };
