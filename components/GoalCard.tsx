'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Goal } from '@/lib/db';

interface GoalCardProps {
  goal: Goal;
  onClick: () => void;
}

export function GoalCard({ goal, onClick }: GoalCardProps) {
  const percentage = Math.min((goal.current_amount / goal.target_amount) * 100, 100);
  const daysSince = Math.floor((Date.now() - goal.created_at) / (1000 * 60 * 60 * 24));

  return (
    <Card
      className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="text-3xl">{goal.emoji}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate">{goal.name}</h3>
          <p className="text-sm text-muted-foreground">
            Saving up since {daysSince} {daysSince === 1 ? 'day' : 'days'}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">{percentage.toFixed(1)}%</span>
          <span className="text-muted-foreground">
            ${goal.current_amount.toFixed(2)} / ${goal.target_amount.toFixed(2)}
          </span>
        </div>
        <Progress value={percentage} className="h-2" />
      </div>

      {goal.status === 'completed' && (
        <div className="mt-3 text-center text-sm font-medium text-green-600 dark:text-green-400">
          ✓ Goal Completed!
        </div>
      )}
      {goal.status === 'abandoned' && (
        <div className="mt-3 text-center text-sm font-medium text-muted-foreground">
          Abandoned
        </div>
      )}
    </Card>
  );
}
