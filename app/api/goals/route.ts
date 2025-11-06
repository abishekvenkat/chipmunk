import { NextRequest, NextResponse } from 'next/server';
import { goalOperations, CreateGoalInput } from '@/lib/db';

export async function GET() {
  try {
    const goals = goalOperations.getAll();
    return NextResponse.json(goals);
  } catch (error) {
    console.error('Error fetching goals:', error);
    return NextResponse.json({ error: 'Failed to fetch goals' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CreateGoalInput;

    if (!body.emoji || !body.name || !body.target_amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (body.target_amount <= 0) {
      return NextResponse.json(
        { error: 'Target amount must be positive' },
        { status: 400 }
      );
    }

    const id = goalOperations.create(body);
    const goal = goalOperations.getById(id);
    return NextResponse.json(goal, { status: 201 });
  } catch (error) {
    console.error('Error creating goal:', error);
    return NextResponse.json({ error: 'Failed to create goal' }, { status: 500 });
  }
}
