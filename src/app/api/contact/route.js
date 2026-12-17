import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, budget, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and project brief are required.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'SynthCraft.dev@gmail.com';

    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'SynthCraft Studio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `New SynthCraft Inquiry: ${service || 'Creative / Custom Idea'} (${name})`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || 'N/A'}`,
            `Company: ${company || 'N/A'}`,
            `Engagement: ${service || 'Creative / Custom Idea'}`,
            `Budget: ${budget}`,
            '',
            'Project Brief:',
            message,
          ].join('\n'),
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Resend error:', errText);
        return NextResponse.json(
          { error: 'Failed to dispatch email. Please email SynthCraft.dev@gmail.com directly.' },
          { status: 502 }
        );
      }
    } else {
      console.log('New SynthCraft Lead (Local Dev):', {
        name,
        email,
        phone,
        company,
        service,
        budget,
        message,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}