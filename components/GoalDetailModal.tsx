'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { Goal, Transaction } from '@/lib/db';
import { Plus, Minus, Edit2, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GoalDetailModalProps {
  goal: Goal;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
}

export function GoalDetailModal({ goal, open, onOpenChange, onUpdate }: GoalDetailModalProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [amount, setAmount] = useState('');
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [newTarget, setNewTarget] = useState(goal.target_amount.toString());
  const [isLoading, setIsLoading] = useState(false);
  const [currentGoal, setCurrentGoal] = useState(goal);

  const percentage = Math.min((currentGoal.current_amount / currentGoal.target_amount) * 100, 100);
  const amountLeft = Math.max(currentGoal.target_amount - currentGoal.current_amount, 0);

  useEffect(() => {
    if (open) {
      fetchTransactions();
      fetchCurrentGoal();
    }
  }, [open, goal.id]);

  const fetchCurrentGoal = async () => {
    try {
      const response = await fetch(`/api/goals/${goal.id}`);
      const data = await response.json();
      setCurrentGoal(data);
    } catch (error) {
      console.error('Error fetching goal:', error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await fetch(`/api/goals/${goal.id}/transactions`);
      const data = await response.json();
      setTransactions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handleTransaction = async (type: 'add' | 'withdraw') => {
    const parsedAmount = parseFloat(amount);
    if (!amount || parsedAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/goals/${goal.id}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parsedAmount, type }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentGoal(data.goal);
        fetchTransactions();
        setAmount('');

        // Trigger celebration if goal is completed
        if (data.goal.status === 'completed' && currentGoal.status !== 'completed') {
          triggerCelebration();
        }

        onUpdate();
      } else {
        const error = await response.json();
        alert(error.error || `Failed to ${type} money`);
      }
    } catch (error) {
      console.error(`Error ${type}ing money:`, error);
      alert(`Failed to ${type} money`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateTarget = async () => {
    const parsedTarget = parseFloat(newTarget);
    if (parsedTarget <= 0) {
      alert('Target amount must be positive');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/goals/${goal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_amount: parsedTarget }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentGoal(data);
        setIsEditingTarget(false);
        onUpdate();
      } else {
        alert('Failed to update target amount');
      }
    } catch (error) {
      console.error('Error updating target:', error);
      alert('Failed to update target amount');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGiveUp = async () => {
    if (!confirm('Are you sure you want to give up on this goal? This cannot be undone.')) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/goals/${goal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'abandoned' }),
      });

      if (response.ok) {
        triggerSadEffect();
        onUpdate();
        setTimeout(() => onOpenChange(false), 2000);
      } else {
        alert('Failed to abandon goal');
      }
    } catch (error) {
      console.error('Error abandoning goal:', error);
      alert('Failed to abandon goal');
    } finally {
      setIsLoading(false);
    }
  };

  const triggerCelebration = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD700', '#FFA500', '#FF6347'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD700', '#FFA500', '#FF6347'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  const triggerSadEffect = () => {
    // Sad rain effect
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        startVelocity: 0,
        ticks: 200,
        gravity: 0.8,
        origin: { x: Math.random(), y: 0 },
        colors: ['#87CEEB', '#4682B4'],
        shapes: ['circle'],
        scalar: 0.8,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{currentGoal.emoji}</span>
            <div>
              <DialogTitle className="text-2xl">{currentGoal.name}</DialogTitle>
              <DialogDescription>
                Track your progress and manage your savings
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Progress Section */}
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-3xl font-bold">{percentage.toFixed(1)}%</span>
                <div className="text-right">
                  <div className="text-2xl font-semibold">
                    ${currentGoal.current_amount.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    of ${currentGoal.target_amount.toFixed(2)}
                  </div>
                </div>
              </div>
              <Progress value={percentage} className="h-3" />
              <div className="text-center text-muted-foreground">
                ${amountLeft.toFixed(2)} left to reach your goal
              </div>
            </div>
          </Card>

          {/* Add/Withdraw Money */}
          {currentGoal.status === 'active' && (
            <Card className="p-4">
              <Label className="text-base font-semibold mb-3 block">
                Manage Funds
              </Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Amount"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={isLoading}
                />
                <Button
                  onClick={() => handleTransaction('add')}
                  disabled={isLoading}
                  className="gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
                <Button
                  onClick={() => handleTransaction('withdraw')}
                  disabled={isLoading}
                  variant="outline"
                  className="gap-2"
                >
                  <Minus className="h-4 w-4" />
                  Withdraw
                </Button>
              </div>
            </Card>
          )}

          {/* Target Amount */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-base font-semibold">Target Amount</Label>
              {!isEditingTarget && currentGoal.status === 'active' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditingTarget(true)}
                  className="gap-2"
                >
                  <Edit2 className="h-3 w-3" />
                  Edit
                </Button>
              )}
            </div>
            {isEditingTarget ? (
              <div className="flex gap-2">
                <Input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                />
                <Button onClick={handleUpdateTarget} disabled={isLoading}>
                  Save
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsEditingTarget(false);
                    setNewTarget(currentGoal.target_amount.toString());
                  }}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="text-2xl font-semibold">
                ${currentGoal.target_amount.toFixed(2)}
              </div>
            )}
          </Card>

          {/* Transactions */}
          <Card className="p-4">
            <Label className="text-base font-semibold mb-3 block">
              Transaction History
            </Label>
            {transactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">
                No transactions yet
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex justify-between items-center p-2 rounded hover:bg-accent"
                  >
                    <span className="text-sm text-muted-foreground">
                      {formatDate(transaction.created_at)}
                    </span>
                    <span
                      className={`font-semibold ${
                        transaction.type === 'add'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {transaction.type === 'add' ? '+' : '-'}$
                      {transaction.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <DialogFooter>
          {currentGoal.status === 'active' && (
            <Button
              variant="destructive"
              onClick={handleGiveUp}
              disabled={isLoading}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Give Up
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
