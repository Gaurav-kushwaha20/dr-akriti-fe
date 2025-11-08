// const currentPM = process.env.npm_execpath;

// if (!currentPM?.includes('pnpm')) {
//     console.error('\x1b[31m✖ This project can only be run with pnpm!\x1b[0m');
//     process.exit(1);
// }

// console.log('\x1b[32m✅ Running with pnpm\x1b[0m');

// const currentPM = process.env.npm_execpath || process.env.npm_config_user_agent;

// if (!currentPM || !currentPM.includes('pnpm')) {
//     console.error('\x1b[31m✖ This project can only be run with pnpm!\x1b[0m');
//     process.exit(1);
// }

// console.log('\x1b[32m✅ Running with pnpm\x1b[0m');

// check-pnpm.js
const userAgent = process.env.npm_config_user_agent || '';
const isPnpm = userAgent.toLowerCase().startsWith('pnpm');

if (!isPnpm) {
  console.error('\x1b[31m✖ This project can only be run with pnpm!\x1b[0m');
  process.exit(1);
}

console.log('\x1b[32m✅ Running with pnpm\x1b[0m');
