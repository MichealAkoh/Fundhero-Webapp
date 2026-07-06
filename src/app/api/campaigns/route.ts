import { NextResponse } from 'next/server';
import { memoryDb, db } from '@/lib/db';
import { campaigns, campaignMilestones, campaignTeams } from '@/lib/db/schema';

// GET /api/campaigns
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const searchQuery = searchParams.get('search') || '';
    const filterType = searchParams.get('type') || 'all';

    // If live Drizzle is initialized, we would query the database, otherwise use memoryDb
    let campaignList: any[] = db ? await db.select().from(campaigns) : memoryDb.campaigns;

    // Apply filtering matching explore logic
    if (category !== 'all') {
      campaignList = campaignList.filter(c => c.category === category);
    }
    if (searchQuery) {
      campaignList = campaignList.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterType !== 'all') {
      campaignList = campaignList.filter(c => c.type.toLowerCase() === filterType.toLowerCase());
    }

    // Map milestones count description
    const campaignsWithMilestones = campaignList.map(c => {
      const miles = memoryDb.milestones.filter(m => m.campaignId === c.id);
      const total = miles.length;
      const done = miles.filter(m => m.completed).length;
      return {
        ...c,
        milestones: total > 0 ? `${done} of ${total} complete` : '0 milestones'
      };
    });

    return NextResponse.json({ success: true, data: campaignsWithMilestones });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/campaigns
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, category, targetGoal, deadline, type, nomineeName, nomineeEmail, milestones, coHosts, location } = body;

    const newId = `campaign-${Date.now()}`;
    const newCampaign = {
      id: newId,
      title,
      description,
      category,
      targetGoal: parseInt(targetGoal),
      raisedAmount: 0,
      deadline,
      status: 'Active',
      location: location || 'San Jose, California',
      creatorId: 'marcus-dutra',
      nomineeName: nomineeName || null,
      nomineeEmail: nomineeEmail || null,
      nomineeStatus: nomineeName ? 'pending' : 'claimed',
      nomineeId: null,
      type: type || 'Solo',
      createdAt: new Date(),
    };

    if (db) {
      // Execute inserts in production database
      await db.insert(campaigns).values(newCampaign);
      
      if (milestones && milestones.length > 0) {
        const milestoneValues = milestones.map((m: any, idx: number) => ({
          id: `milestone-${newId}-${idx}`,
          campaignId: newId,
          stepName: m.name,
          percentAllocation: parseInt(m.amount),
          completed: false,
          evidenceUrl: 'Pending progress report.'
        }));
        await db.insert(campaignMilestones).values(milestoneValues);
      }
    } else {
      // Add to in-memory store
      memoryDb.campaigns.unshift(newCampaign);
      
      if (milestones && milestones.length > 0) {
        milestones.forEach((m: any, idx: number) => {
          memoryDb.milestones.push({
            id: `milestone-${newId}-${idx}`,
            campaignId: newId,
            stepName: m.name,
            percentAllocation: parseInt(m.amount),
            completed: false,
            evidenceUrl: 'Pending progress report.'
          });
        });
      }

      if (coHosts && coHosts.length > 0 && type === 'team') {
        coHosts.forEach((email: string, idx: number) => {
          if (email) {
            memoryDb.teams.push({
              id: `team-${newId}-${idx}`,
              campaignId: newId,
              userEmail: email,
              name: email.split('@')[0],
              role: 'Co-Host',
              raisedAmount: 0
            });
          }
        });
      }
    }

    return NextResponse.json({ success: true, data: newCampaign });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
