import { NextResponse } from 'next/server';
import { memoryDb, db } from '@/lib/db';
import { campaigns, campaignMilestones, campaignTeams, donations } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    let campaignItem: any = null;
    let milestonesList: any[] = [];
    let hostsList: any[] = [];
    let commentsList: any[] = [];

    if (db) {
      const campaignResult = await db.select().from(campaigns).where(eq(campaigns.id, id)).limit(1);
      if (campaignResult.length > 0) {
        campaignItem = campaignResult[0];
        milestonesList = await db.select().from(campaignMilestones).where(eq(campaignMilestones.campaignId, id));
        hostsList = await db.select().from(campaignTeams).where(eq(campaignTeams.campaignId, id));
        commentsList = await db.select().from(donations).where(eq(donations.campaignId, id));
      }
    } else {
      campaignItem = memoryDb.campaigns.find(c => c.id === id);
      if (campaignItem) {
        milestonesList = memoryDb.milestones.filter(m => m.campaignId === id);
        hostsList = memoryDb.teams.filter(t => t.campaignId === id);
        commentsList = memoryDb.donations.filter(d => d.campaignId === id);
      }
    }

    if (!campaignItem) {
      return NextResponse.json({ success: false, error: 'Campaign not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        ...campaignItem,
        milestones: milestonesList,
        hosts: hostsList,
        comments: commentsList
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
