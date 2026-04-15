const fs = require('fs');
const path = require('path');
const { scanEndpoint } = require('./scanners/apiScanner');
const chalk = require('chalk');
const figlet = require('figlet');

function printBanner () {
    console.log(
        chalk.cyan(
            figlet.textSync('Nynerdly',
                {
                    font: "Ogre",
                    horizontalLayout: "universal smushing",
                    verticalLayout: "universal smushing",
                    width: 85,
                }
            )
        )
    )

    console.log();

    console.log (
        chalk.rgb(89, 0, 255, 1).bold(' Security Toolkit v1.0.0, by Kamnynerdly')
    )
    console.log();
    console.log(chalk.gray('------------------------------------------\n'));
}

async function main() {
  printBanner();

  const filePath = path.join(__dirname, '..', 'endpoints.txt');
  const fileContent = fs.readFileSync(filePath, 'utf-8');

  const urls = fileContent
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  console.log(`🔎 Found ${urls.length} endpoints to scan.\n`);

  const results = [];

  for (const url of urls) {
    const result = await scanEndpoint(url);
    results.push(result);
  }

  const resultsPath = path.join(__dirname, '..', 'scan-results.json');
  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2), 'utf-8');

  console.log(`✅ Scan finished.`);
  console.log(`Results saved to: ${resultsPath}`);
}

main().catch((err) => {
  console.error('Unexpected error in main():', err);
});