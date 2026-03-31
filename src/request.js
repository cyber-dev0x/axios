const http = require('http');
const https = require('https');
const url = require('url');

function normalizeUrl(requestUrl, baseURL) {
  return new URL(requestUrl, baseURL || undefined).toString();
}

function request(config) {
  return new Promise((resolve, reject) => {
    if (!config || !config.url) {
      reject(new Error('Request config must include a url.'));
      return;
    }

    const parsedUrl = normalizeUrl(config.url, config.baseURL);
    const parsed = url.parse(parsedUrl);
    const transport = parsed.protocol === 'https:' ? https : http;

    const requestOptions = {
      method: (config.method || 'get').toUpperCase(),
      headers: config.headers || {},
      timeout: config.timeout || 0,
      ...parsed
    };

    const req = transport.request(parsedUrl, requestOptions, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const data = Buffer.concat(chunks).toString('utf8');
        resolve({
          status: res.statusCode,
          statusText: res.statusMessage,
          headers: res.headers,
          data,
          config
        });
      });
    });

    req.on('error', reject);
    if (config.data) {
      req.write(JSON.stringify(config.data));
    }
    req.end();
  });
}

module.exports = { request };
