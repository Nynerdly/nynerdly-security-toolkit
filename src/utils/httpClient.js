const https = require('https');

function get(url, timeout = 5000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();

    const req = https.get(url, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        const durationMs = Date.now() - start;
        resolve({
          status: res.statusCode,
          headers: res.headers,
          durationMs,
        });
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.setTimeout(timeout, () => {
      req.destroy(new Error('Request timed out'));
    });
  });
}

module.exports = { get };