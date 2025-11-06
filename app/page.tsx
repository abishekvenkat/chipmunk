'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AddGoalModal } from '@/components/AddGoalModal';
import { GoalCard } from '@/components/GoalCard';
import { GoalDetailModal } from '@/components/GoalDetailModal';
import { AboutModal } from '@/components/AboutModal';
import { Goal } from '@/lib/db';
import { Download, Upload, Info, Plus } from 'lucide-react';

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      const response = await fetch('/api/goals');
      const data = await response.json();
      setGoals(data);
    } catch (error) {
      console.error('Error fetching goals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleExport = async () => {
    try {
      const response = await fetch('/api/export');
      const data = await response.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chipmunk-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting data:', error);
      alert('Failed to export data');
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const text = await file.text();
        const data = JSON.parse(text);
        const response = await fetch('/api/import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          alert('Data imported successfully!');
          fetchGoals();
        } else {
          alert('Failed to import data');
        }
      } catch (error) {
        console.error('Error importing data:', error);
        alert('Failed to import data');
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🐿️</div>
            <h1 className="text-2xl font-bold">Chipmunk</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleExport} title="Export">
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleImport} title="Import">
              <Upload className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setIsAboutModalOpen(true)} title="About">
              <Info className="h-4 w-4" />
            </Button>
            <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Goal
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : goals.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🐿️</div>
            <h2 className="text-2xl font-semibold mb-2">No goals yet</h2>
            <p className="text-muted-foreground mb-6">
              Start saving for your dreams! Create your first goal.
            </p>
            <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Your First Goal
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onClick={() => setSelectedGoal(goal)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      <AddGoalModal
        open={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onSuccess={fetchGoals}
      />

      {selectedGoal && (
        <GoalDetailModal
          goal={selectedGoal}
          open={!!selectedGoal}
          onOpenChange={(open) => !open && setSelectedGoal(null)}
          onUpdate={fetchGoals}
        />
      )}

      <AboutModal
        open={isAboutModalOpen}
        onOpenChange={setIsAboutModalOpen}
      />
    </div>
  );
}
