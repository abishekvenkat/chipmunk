import { NextResponse } from 'next/server';
import { goalOperations, transactionOperations } from '@/lib/db';

export async function GET() {
  try {
    const goals = goalOperations.getAll();
    const exportData = goals.map(goal => ({
      ...goal,
      transactions: transactionOperations.getByGoalId(goal.id),
    }));

    return NextResponse.json({
      version: '1.0',
      exportDate: Date.now(),
      data: exportData,
    });
  } catch (error) {
    console.error('Error exporting data:', error);
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
  }
}
