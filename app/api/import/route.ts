import { NextRequest, NextResponse } from 'next/server';
import { goalOperations, transactionOperations } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.data || !Array.isArray(body.data)) {
      return NextResponse.json(
        { error: 'Invalid import data format' },
        { status: 400 }
      );
    }

    const imported = {
      goals: 0,
      transactions: 0,
    };

    for (const item of body.data) {
      if (!item.emoji || !item.name || !item.target_amount) {
        continue;
      }

      const goalId = goalOperations.create({
        emoji: item.emoji,
        name: item.name,
        target_amount: item.target_amount,
      });
      imported.goals++;

      if (item.transactions && Array.isArray(item.transactions)) {
        for (const transaction of item.transactions) {
          if (transaction.amount && transaction.type) {
            transactionOperations.create({
              goal_id: goalId,
              amount: transaction.amount,
              type: transaction.type,
            });
            imported.transactions++;
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      imported
    });
  } catch (error) {
    console.error('Error importing data:', error);
    return NextResponse.json({ error: 'Failed to import data' }, { status: 500 });
  }
}
