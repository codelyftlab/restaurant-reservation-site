import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@/lib/supabase/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { date, time, partySize, name, email, phone, requests } = data;

    // 1. Insert into Supabase Database (if configured)
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createClient();
      const { error: dbError } = await supabase
        .from('reservations')
        .insert([{ 
          name, email, phone, date, time, party_size: partySize, requests, status: 'pending' 
        }]);
      
      if (dbError) {
        console.error('Failed to insert reservation into database:', dbError);
      }
    }

    // Only attempt to send emails if the API key is configured.
    // Otherwise, mock success so the frontend continues to work during development.
    if (process.env.RESEND_API_KEY) {
      // 1. Send notification to the restaurant
      await resend.emails.send({
        from: 'onboarding@resend.dev', // Use Resend's testing email for development
        to: ['reservations@kogetsu.com'], // The restaurant's actual email (Replace with your Resend account email for testing)
        subject: `New Reservation Request: ${name} - ${date} @ ${time}`,
        html: `
          <h2>New Reservation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Party Size:</strong> ${partySize}</p>
          <p><strong>Special Requests:</strong> ${requests || 'None'}</p>
        `,
      });

      // 2. Send confirmation to the guest
      await resend.emails.send({
        from: 'onboarding@resend.dev', // Use Resend's testing email for development
        to: [email],
        subject: 'Your Reservation Request - Kōgetsu',
        html: `
          <h2>Request Received</h2>
          <p>Dear ${name},</p>
          <p>Thank you for requesting a reservation at Kōgetsu.</p>
          <p>We have received your request for <strong>${partySize} guests</strong> on <strong>${date}</strong> at <strong>${time}</strong>.</p>
          <p>Our team will review your request and contact you shortly to confirm your seats.</p>
          <br/>
          <p>Warm regards,</p>
          <p>The Kōgetsu Team</p>
        `,
      });
    } else {
      console.log('No RESEND_API_KEY found. Mocking email delivery for reservation:', data);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing reservation:', error);
    return NextResponse.json(
      { error: 'Failed to process reservation.' },
      { status: 500 }
    );
  }
}
