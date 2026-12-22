import fs from 'node:fs/promises';
import path from 'node:path';
import defaultSettings from '../data/site-settings.json';

const SETTINGS_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'site-settings.json');
const SETTINGS_TTL_MS = 30 * 1000;

let cachedSettings = null;
let cachedAt = 0;

export const API_BASE_URL = (
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://liveapi.sattalives.com/api'
).replace(/\/+$/, '');

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    defaultSettings.siteUrl ||
    'https://sattalives.com'
  ).replace(/\/+$/, '');
}

export async function getSiteSettings() {
  const now = Date.now();
  if (cachedSettings && now - cachedAt < SETTINGS_TTL_MS) {
    return cachedSettings;
  }

  let fileSettings = {};
  try {
    const raw = await fs.readFile(SETTINGS_FILE_PATH, 'utf8');
    fileSettings = JSON.parse(raw);
  } catch {
    fileSettings = {};
  }

  const merged = {
    ...defaultSettings,
    ...fileSettings,
    siteUrl: (
      process.env.NEXT_PUBLIC_SITE_URL ||
      fileSettings.siteUrl ||
      defaultSettings.siteUrl ||
      'https://sattalives.com'
    ).replace(/\/+$/, ''),
    contactEmail:
      process.env.CONTACT_EMAIL ??
      fileSettings.contactEmail ??
      defaultSettings.contactEmail ??
      'support@sattalives.com',
    contactPhone:
      process.env.CONTACT_PHONE ??
      fileSettings.contactPhone ??
      defaultSettings.contactPhone ??
      '',
  };

  cachedSettings = merged;
  cachedAt = now;
  return merged;
}

export function invalidateSiteSettingsCache() {
  cachedSettings = null;
  cachedAt = 0;
}

