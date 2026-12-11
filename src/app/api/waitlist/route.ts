import { NextResponse } from 'next/server';

const waitlistEndpoint = process.env.WAITLIST_ENDPOINT_URL;
const waitlistApiKey = process.env.WAITLIST_ENDPOINT_API_KEY;

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Please provide a valid enquiry.' }, { status: 400 });
    }

    const input = body as Record<string, unknown>;
    const fullName = typeof input.fullName === 'string' ? input.fullName.trim() : '';
    const email = typeof input.email === 'string' ? input.email.trim() : '';
    const company = typeof input.company === 'string' ? input.company.trim() : '';
    const serviceInterest = typeof input.serviceInterest === 'string' ? input.serviceInterest.trim() : '';
    const projectDetails = typeof input.projectDetails === 'string' ? input.projectDetails.trim() : '';

    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (fullName.length > 120 || company.length > 120 || serviceInterest.length > 120 || projectDetails.length > 2000) {
      return NextResponse.json({ error: 'Some enquiry fields exceed the permitted length.' }, { status: 400 });
    }

    if (!waitlistEndpoint) {
      return NextResponse.json(
        { error: 'Enquiry submission is not configured yet. Please email Axulotech@outlook.com.' },
        { status: 503 },
      );
    }

    const lead = {
      fullName,
      email,
      company,
      serviceInterest,
      projectDetails,
      source: 'axulo-landing',
      capturedAt: new Date().toISOString(),
    };

    const forwardResponse = await fetch(waitlistEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(waitlistApiKey ? { Authorization: `Bearer ${waitlistApiKey}` } : {}),
      },
      body: JSON.stringify(lead),
    });

    if (!forwardResponse.ok) {
      return NextResponse.json({ error: 'We could not submit your enquiry. Please email Axulotech@outlook.com.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('partnership enquiry failed', error);
    return NextResponse.json({ error: 'Unexpected error while processing your enquiry.' }, { status: 500 });
  }
}
