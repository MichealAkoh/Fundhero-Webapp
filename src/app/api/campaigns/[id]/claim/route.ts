import { NextResponse } from 'next/server';
import { memoryDb, db } from '@/lib/db';
import { campaigns } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { nomineeId } = body;

    const resolvedNomineeId = nomineeId || 'marcus-dutra'; // Default to current logged-in demo user

    if (db) {
      // Connect in production db
      await db.update(campaigns)
        .set({ nomineeId: resolvedNomineeId, nomineeStatus: 'claimed' })
        .where(eq(campaigns.id, id));
    } else {
      // Connect in memory database
      const campaign = memoryDb.campaigns.find(c => c.id === id);
      if (!campaign) {
        return NextResponse.json({ success: false, error: 'Campaign not found' }, { status: 404 });
      }

      campaign.nomineeId = resolvedNomineeId;
      campaign.nomineeStatus = 'claimed';
    }

    return NextResponse.json({ success: true, data: { campaignId: id, nomineeId: resolvedNomineeId } });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
