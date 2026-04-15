const chalk = require('chalk');
const { get } = require('../utils/httpClient');

function getStatusInfo(status) {
  if (status >= 200 && status < 300) {
    return {
      label: 'OK',
      color: 'green',
      message: '2xx Request completed successfully.',
      risk: 'low',
    };
  }

  if (status >= 300 && status < 400) {
    return {
      label: 'Redirection',
      color: 'yellowBright',
      message:
        '3xx redirection detected: Review the Location header and confirm that redirect targets are expected and controlled.',
      risk: 'medium',
    };
  }

  if (status === 401) {
    return {
      label: 'Unauthorized',
      color: 'yellowBright',
      message:
        '401 Unauthorized: endpoint exists but requires authentication. Check auth / tokens / headers.',
      risk: 'medium',
    };
  }

  if (status === 403) {
    return {
      label: 'Forbidden',
      color: 'yellowBright',
      message:
        '403 Forbidden: The endpoint exists but access is denied. Review authorization rules and access control.',
      risk: 'medium',
    };
  }

  if (status >= 400 && status < 500) {
    return {
      label: 'Client error',
      color: 'yellowBright',
      message:
        '4xx client-side error: Review permissions, authentication, input validation and exposed endpoints.',
      risk: 'medium',
    };
  }

  if (status >= 500) {
    return {
      label: 'Server error',
      color: 'redBright',
      message:
        '5xx server-side error: May indicate misconfiguration, instability or unhandled exceptions on the backend.',
      risk: 'high',
    };
  }

  return {
    label: 'Unknown',
    color: 'cyanBright',
    message: 'Unexpected status code. Requires manual review',
    risk: 'unknown',
  };
}

function printHeader(headers, name, label) {
  const key = name.toLowerCase();
  const value = headers && headers[key];
  if (value) {
    console.log(`   ${label}: ${value}`);
  }
}

async function scanEndpoint(url) {
  console.log(chalk.cyan.bold(`\n[SCAN] Testing endpoint: ${url}`));

  try {
    const response = await get(url);
    const { status, headers = {}, durationMs } = response;
    const statusInfo = getStatusInfo(status);

    const statusLine = `Status: ${status} (${statusInfo.label})`;
    console.log(chalk[statusInfo.color](statusLine));
    console.log(chalk[statusInfo.color](`   ${statusInfo.message}`));
    console.log(`   Response time: ${durationMs} ms`);

    console.log('\n   Headers snapshot:');
    printHeader(headers, 'server', 'Server');
    printHeader(headers, 'x-powered-by', 'X-Powered-By');
    printHeader(headers, 'content-type', 'Content-Type');
    printHeader(headers, 'date', 'Date');

    if (status >= 300 && status < 400) {
      printHeader(headers, 'location', 'Location');
    }

    const warnings = [];

    if (durationMs > 1000) {
      warnings.push(
        `Slow response (${durationMs} ms), can indicate performance issues or be a DoS target.`
      );
    }

    if (headers['x-powered-by']) {
      warnings.push(
        'X-Powered-By header is exposed, can leak framework / tech stack details.'
      );
    }

    if (headers['server'] && /[0-9]/.test(headers['server'])) {
      warnings.push(
        `Server header seems to leak a version ("${headers['server']}"). Consider hiding exact versions.`
      );
    }

    if (warnings.length > 0) {
      console.log(chalk.magenta('\n   Potential issues:'));
      for (const w of warnings) {
        console.log(chalk.magenta(`   - ${w}`));
      }
    }

    console.log(''); 

    return {
      url,
      status,
      label: statusInfo.label,
      risk: statusInfo.risk,
      durationMs,
      server: headers['server'] || null,
      xPoweredBy: headers['x-powered-by'] || null,
      location: headers['location'] || null,
      warnings,
    };
  } catch (err) {
    console.error(chalk.red(`Request failed: ${err.message}`));

    return {
      url,
      error: err.message,
    };
  }
}

module.exports = { scanEndpoint };