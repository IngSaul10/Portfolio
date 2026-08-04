import type { APIRoute } from 'astro';

const rateLimitMap = new Map<string, { count: number, timestamp: number }>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 3;

export const POST: APIRoute = async ({ request }) => {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const rateData = rateLimitMap.get(ip);

    if (rateData) {
      if (now - rateData.timestamp < RATE_LIMIT_WINDOW) {
        if (rateData.count >= MAX_REQUESTS) {
          return new Response(JSON.stringify({ success: false, error: 'Too many requests. Please try again later.' }), { status: 429 });
        }
        rateData.count++;
      } else {
        rateLimitMap.set(ip, { count: 1, timestamp: now });
      }
    } else {
      rateLimitMap.set(ip, { count: 1, timestamp: now });
    }

    const data = await request.json();
    const { name, email, message, b_name } = data;
    const turnstileResponse = data['cf-turnstile-response'];

    // Honeypot check
    if (b_name) {
      return new Response(JSON.stringify({ success: true, message: 'Message sent successfully' }), { status: 200 });
    }

    // Turnstile check
    if (!turnstileResponse) {
      return new Response(JSON.stringify({ success: false, error: 'Please verify that you are human.' }), { status: 400 });
    }

    const turnstileVerify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: import.meta.env.TURNSTILE_SECRET_KEY,
        response: turnstileResponse,
        remoteip: ip !== 'unknown' ? ip : ''
      })
    });

    const turnstileData = await turnstileVerify.json();
    if (!turnstileData.success) {
      return new Response(JSON.stringify({ success: false, error: 'Captcha verification failed.' }), { status: 400 });
    }

    const payload = {
      service_id: import.meta.env.EMAILJS_SERVICE_ID,
      template_id: import.meta.env.EMAILJS_TEMPLATE_ID,
      user_id: import.meta.env.EMAILJS_PUBLIC_KEY,
      accessToken: import.meta.env.EMAILJS_PRIVATE_KEY,
      template_params: {
        name,
        email,
        message,
      }
    };

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return new Response(JSON.stringify({ success: true, message: 'Email sent successfully' }), { status: 200 });
    } else {
      const errorText = await response.text();
      return new Response(JSON.stringify({ success: false, error: errorText }), { status: response.status });
    }
  } catch (error: any) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
