#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const os = require('os');

/**
 * Send a desktop notification
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 */
function sendNotification(title, message) {
  const scriptPath = path.join(os.homedir(), '.claude', 'scripts', 'notify.sh');

  try {
    execSync(`bash "${scriptPath}" "${title.replace(/"/g, '\\"')}" "${message.replace(/"/g, '\\"')}"`, {
      stdio: 'inherit'
    });
    console.log('Notification sent');
  } catch (error) {
    console.error('Failed to send notification:', error.message);
    // Fallback: just beep
    process.stdout.write('\x07');
  }
}

// Parse command line arguments
const args = process.argv.slice(2);
const title = args[0] || 'Claude Code';
const message = args[1] || 'Your attention is needed!';

sendNotification(title, message);
