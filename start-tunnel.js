/**
 * Universal Expo Tunnel Launcher (Node.js)
 * Works on any Windows machine without PowerShell encoding issues or Expo login!
 * Automatically downloads cloudflared (if missing), starts a public tunnel to port 8081,
 * sets EXPO_PACKAGER_PROXY_URL, and launches `npx expo start`.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { spawn } = require('child_process');

const CLOUDFLARED_EXE = path.join(__dirname, 'cloudflared.exe');
const DOWNLOAD_URL =
  'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      // Handle redirects (GitHub releases redirect to CDN)
      if (
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location
      ) {
        return downloadFile(response.headers.location, dest)
          .then(resolve)
          .catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Download failed with status ${response.statusCode}`));
      }

      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    });

    request.on('error', (err) => {
      reject(err);
    });
  });
}

async function ensureCloudflared() {
  if (fs.existsSync(CLOUDFLARED_EXE)) {
    const stat = fs.statSync(CLOUDFLARED_EXE);
    if (stat.size > 1000000) {
      console.log('[1/3] Found cloudflared.exe');
      return;
    }
  }
  console.log('[1/3] Downloading Cloudflare Tunnel (cloudflared.exe)...');
  await downloadFile(DOWNLOAD_URL, CLOUDFLARED_EXE);
  console.log('[1/3] Download complete!');
}

function startCloudflareTunnel() {
  return new Promise((resolve, reject) => {
    console.log('[2/3] Starting Cloudflare Tunnel on port 8081...');
    const cfProcess = spawn(
      CLOUDFLARED_EXE,
      ['tunnel', '--url', 'http://localhost:8081'],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    let resolved = false;
    const urlRegex = /https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/;

    const handleOutput = (chunk) => {
      const text = chunk.toString();
      const match = text.match(urlRegex);
      if (match && !resolved) {
        resolved = true;
        resolve({ url: match[0], cfProcess });
      }
    };

    cfProcess.stdout.on('data', handleOutput);
    cfProcess.stderr.on('data', handleOutput);

    cfProcess.on('error', (err) => {
      if (!resolved) {
        resolved = true;
        reject(err);
      }
    });

    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        cfProcess.kill();
        reject(new Error('Timed out waiting for Cloudflare Tunnel URL'));
      }
    }, 30000);
  });
}

async function main() {
  try {
    await ensureCloudflared();
    const { url, cfProcess } = await startCloudflareTunnel();

    console.log('==============================================================');
    console.log('  Public Tunnel Ready! Scan the QR code from ANY internet');
    console.log('  (Mobile 4G/5G or any Wi-Fi will work!)');
    console.log('  Tunnel URL:', url);
    console.log('==============================================================');
    console.log('[3/3] Starting Expo Metro Server...');

    const expoEnv = {
      ...process.env,
      EXPO_PACKAGER_PROXY_URL: url,
    };

    const expoProcess = spawn('npx.cmd', ['expo', 'start'], {
      stdio: 'inherit',
      env: expoEnv,
      shell: true,
    });

    const cleanup = () => {
      try {
        cfProcess.kill();
      } catch (e) {}
      process.exit(0);
    };

    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    expoProcess.on('exit', cleanup);
  } catch (err) {
    console.error('Cloudflare Tunnel error:', err.message);
    console.log('Falling back to standard Expo server...');
    spawn('npx.cmd', ['expo', 'start'], {
      stdio: 'inherit',
      shell: true,
    });
  }
}

main();

