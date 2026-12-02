import { spawn } from 'node:child_process';

const env = {
  ...process.env,
  FUNCTIONS_DISCOVERY_TIMEOUT: process.env.FUNCTIONS_DISCOVERY_TIMEOUT || '60',
};

function runCommand(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env,
    });

    const forwardSignal = (signal) => {
      if (!child.killed) {
        child.kill(signal);
      }
    };

    process.on('SIGINT', forwardSignal);
    process.on('SIGTERM', forwardSignal);

    child.on('error', (err) => {
      process.off('SIGINT', forwardSignal);
      process.off('SIGTERM', forwardSignal);
      reject(err);
    });

    child.on('exit', (code) => {
      process.off('SIGINT', forwardSignal);
      process.off('SIGTERM', forwardSignal);
      resolve(code ?? 0);
    });
  });
}

async function main() {
  const buildCode = await runCommand('npm', ['run', 'build', '--prefix', 'functions']);
  if (buildCode !== 0) {
    process.exit(buildCode);
  }

  const emulatorCode = await runCommand('npx', [
    'firebase',
    'emulators:start',
    '--only',
    'functions,firestore',
  ]);
  process.exit(emulatorCode);
}

main().catch((err) => {
  console.error('Failed to start Firebase emulators:', err);
  process.exit(1);
});
