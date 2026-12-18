import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (
      name.length < 2 ||
      name.length > 100 ||
      !EMAIL_RE.test(email) ||
      subject.length < 2 ||
      subject.length > 200 ||
      message.length < 10 ||
      message.length > 2000
    ) {
      return NextResponse.json(
        { error: 'Please complete all fields (message must be at least 10 characters).' },
        { status: 400 }
      );
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return NextResponse.json({ success: true, mode: 'offline-accepted' });
    }

    const supabase = createClient();
    const { error } = await supabase.from('contacts').insert({ name, email, subject, message });

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[api/contact]', err);
    return NextResponse.json({ error: 'Unable to send message right now.' }, { status: 500 });
  }
}
