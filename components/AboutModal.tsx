'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Github } from 'lucide-react';

interface AboutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AboutModal({ open, onOpenChange }: AboutModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🐿️</span>
            <DialogTitle className="text-2xl">Chipmunk</DialogTitle>
          </div>
          <DialogDescription className="text-base leading-relaxed">
            Save for your dreams, one acorn at a time.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
            Chipmunk helps you visualize your savings goals and track your progress toward achieving them.
            Set goals, add funds, and celebrate your milestones!
          </p>
          <div className="flex items-center gap-2 text-sm">
            <Github className="h-4 w-4" />
            <a
              href="https://github.com/abishekvenkat/chipmunk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              View on GitHub
            </a>
          </div>
          <div className="text-sm text-muted-foreground">
            Version 1.0
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
