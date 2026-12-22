import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const mobile = String(body?.mobile || '').trim();
    const message = String(body?.message || '').trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { status: 400, message: 'Please enter your name.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { status: 400, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { status: 400, message: 'Please enter a message (at least 5 characters).' },
        { status: 400 }
      );
    }

    // Optional upstream forwarding when configured in environment
    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, mobile, message, submittedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {});
    }

    return NextResponse.json(
      {
        status: 200,
        message: 'Thank you! Your inquiry has been submitted.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { status: 400, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}

