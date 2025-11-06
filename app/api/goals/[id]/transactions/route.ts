import { NextRequest, NextResponse } from 'next/server';
import { transactionOperations, goalOperations, AddTransactionInput } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const goalId = parseInt(id);

    const goal = goalOperations.getById(goalId);
    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    const transactions = transactionOperations.getByGoalId(goalId);
    return NextResponse.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const goalId = parseInt(id);

    const goal = goalOperations.getById(goalId);
    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    if (!body.amount || !body.type) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (body.amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be positive' },
        { status: 400 }
      );
    }

    if (body.type !== 'add' && body.type !== 'withdraw') {
      return NextResponse.json(
        { error: 'Type must be "add" or "withdraw"' },
        { status: 400 }
      );
    }

    if (body.type === 'withdraw' && body.amount > goal.current_amount) {
      return NextResponse.json(
        { error: 'Insufficient funds' },
        { status: 400 }
      );
    }

    const input: AddTransactionInput = {
      goal_id: goalId,
      amount: body.amount,
      type: body.type,
    };

    const transactionId = transactionOperations.create(input);
    const updatedGoal = goalOperations.getById(goalId);

    return NextResponse.json({
      transactionId,
      goal: updatedGoal
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating transaction:', error);
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}
