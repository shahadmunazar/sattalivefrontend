import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSiteSettings, invalidateSiteSettingsCache } from '../../../lib/siteConfig';
import { verifyAdminToken } from '../../../lib/adminAuth';

const SETTINGS_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'site-settings.json');

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json(
    { status: 200, data: settings },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    }
  );
}

export async function PUT(request) {
  const authHeader = request.headers.get('authorization');
  const authorized = await verifyAdminToken(authHeader);
  if (!authorized) {
    return NextResponse.json({ status: 401, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const current = await getSiteSettings();

    const updated = {
      siteName: String(body?.siteName ?? current.siteName).trim() || current.siteName,
      siteUrl: String(body?.siteUrl ?? current.siteUrl).trim() || current.siteUrl,
      tagline: String(body?.tagline ?? current.tagline).trim(),
      contactEmail: String(body?.contactEmail ?? current.contactEmail).trim(),
      contactPhone: String(body?.contactPhone ?? current.contactPhone).trim(),
      contactHours: String(body?.contactHours ?? current.contactHours).trim(),
      apkDownloadUrl: String(body?.apkDownloadUrl ?? current.apkDownloadUrl).trim(),
      gtmId: String(body?.gtmId ?? current.gtmId).trim(),
      disclaimer: String(body?.disclaimer ?? current.disclaimer).trim(),
    };

    await fs.writeFile(SETTINGS_FILE_PATH, JSON.stringify(updated, null, 2) + '\n', 'utf8');
    invalidateSiteSettingsCache();
    revalidatePath('/', 'layout');

    return NextResponse.json({ status: 200, data: updated, message: 'Site settings saved.' });
  } catch (err) {
    return NextResponse.json(
      { status: 500, message: err.message || 'Failed to update settings' },
      { status: 500 }
    );
  }
}
