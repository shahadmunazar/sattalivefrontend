import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminToken } from '../../../../lib/adminAuth';
import { getSeoConfig, invalidateSeoConfigCache, slugifyGameName } from '../../../../lib/gameMetadata';

const SEO_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'seo-config.json');

export async function GET(request) {
  const authHeader = request.headers.get('authorization');
  const authorized = await verifyAdminToken(authHeader);
  if (!authorized) {
    return NextResponse.json({ status: 401, message: 'Unauthorized' }, { status: 401 });
  }

  const config = await getSeoConfig();
  return NextResponse.json({ status: 200, data: config });
}

export async function PUT(request) {
  const authHeader = request.headers.get('authorization');
  const authorized = await verifyAdminToken(authHeader);
  if (!authorized) {
    return NextResponse.json({ status: 401, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const slug = slugifyGameName(body?.slug || body?.displayName || '');
    if (!slug) {
      return NextResponse.json({ status: 400, message: 'Valid game slug is required.' }, { status: 400 });
    }

    const current = await getSeoConfig();
    const existingGame = current.games?.[slug] || {};

    const updatedGame = {
      slug,
      displayName: String(body?.displayName ?? existingGame.displayName ?? slug).trim(),
      meta_title: String(body?.meta_title ?? existingGame.meta_title ?? '').trim(),
      meta_description: String(body?.meta_description ?? existingGame.meta_description ?? '').trim(),
      h1_title: String(body?.h1_title ?? existingGame.h1_title ?? '').trim(),
      result_timing: String(body?.result_timing ?? existingGame.result_timing ?? '').trim(),
      intro_content: String(body?.intro_content ?? existingGame.intro_content ?? '').trim(),
      faqs: Array.isArray(body?.faqs) ? body.faqs : existingGame.faqs || [],
    };

    const nextConfig = {
      ...current,
      games: {
        ...(current.games || {}),
        [slug]: updatedGame,
      },
    };

    await fs.writeFile(SEO_FILE_PATH, JSON.stringify(nextConfig, null, 2) + '\n', 'utf8');
    invalidateSeoConfigCache();
    revalidatePath(`/results/${slug}`);
    revalidatePath(`/charts/${slug}`);
    revalidatePath('/results');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 200, data: updatedGame, message: `SEO metadata updated for ${slug}.` });
  } catch (err) {
    return NextResponse.json(
      { status: 500, message: err.message || 'Failed to update SEO metadata' },
      { status: 500 }
    );
  }
}
