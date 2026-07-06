import { NextResponse } from 'next/server';
import { memoryDb, db } from '@/lib/db';
import { campaigns, donations } from '@/lib/db/schema';
import { eq, sql } from 'drizzle-orm';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { donorName, donorEmail, amount, message, isSubscription } = body;

    const donationAmt = parseFloat(amount);
    if (isNaN(donationAmt) || donationAmt <= 0) {
      return NextResponse.json({ success: false, error: 'Invalid donation amount' }, { status: 400 });
    }

    const newDonationId = `donation-${Date.now()}`;
    const newDonation = {
      id: newDonationId,
      campaignId: id,
      donorName: donorName || 'Anonymous Hero',
      donorEmail: donorEmail || null,
      amount: donationAmt,
      message: message || 'Supported this cause!',
      isSubscription: !!isSubscription,
      createdAt: new Date(),
    };

    if (db) {
      // Execute inserts in production PostgreSQL database
      await db.insert(donations).values(newDonation);
      await db.update(campaigns)
        .set({ raisedAmount: sql`${campaigns.raisedAmount} + ${donationAmt}` })
        .where(eq(campaigns.id, id));
    } else {
      // Check in-memory store
      const campaign = memoryDb.campaigns.find(c => c.id === id);
      if (!campaign) {
        return NextResponse.json({ success: false, error: 'Campaign not found' }, { status: 404 });
      }

      campaign.raisedAmount += donationAmt;
      memoryDb.donations.unshift(newDonation);
    }

    return NextResponse.json({ success: true, data: newDonation });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
