import { NextResponse } from 'next/server';
import { memoryDb, db } from '@/lib/db';
import { withdrawals, users } from '@/lib/db/schema';
import { eq, sql } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, userId } = body;

    const withdrawAmt = parseFloat(amount);
    const resolvedUserId = userId || 'marcus-dutra';

    if (isNaN(withdrawAmt) || withdrawAmt <= 0) {
      return NextResponse.json({ success: false, error: 'Invalid payout amount' }, { status: 400 });
    }

    const newWithdrawalId = `withdrawal-${Date.now()}`;
    const newWithdrawal = {
      id: newWithdrawalId,
      userId: resolvedUserId,
      amount: withdrawAmt,
      status: 'Settled', // Mock auto-settled payout wires
      createdAt: new Date(),
    };

    if (db) {
      // Connect to production PostgreSQL
      await db.insert(withdrawals).values(newWithdrawal);
      await db.update(users)
        .set({ heroPoints: sql`${users.heroPoints} + 10` }) // Reward points for payouts
        .where(eq(users.id, resolvedUserId));
    } else {
      // In-memory update
      const user = memoryDb.users.find(u => u.id === resolvedUserId);
      if (!user) {
        return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
      }

      memoryDb.withdrawals.unshift(newWithdrawal);
    }

    return NextResponse.json({ success: true, data: newWithdrawal });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
