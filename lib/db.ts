import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'chipmunk.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    emoji TEXT NOT NULL,
    name TEXT NOT NULL,
    target_amount REAL NOT NULL,
    current_amount REAL DEFAULT 0,
    created_at INTEGER NOT NULL,
    status TEXT DEFAULT 'active' CHECK(status IN ('active', 'completed', 'abandoned'))
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    goal_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('add', 'withdraw')),
    created_at INTEGER NOT NULL,
    FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE
  );
`);

export interface Goal {
  id: number;
  emoji: string;
  name: string;
  target_amount: number;
  current_amount: number;
  created_at: number;
  status: 'active' | 'completed' | 'abandoned';
}

export interface Transaction {
  id: number;
  goal_id: number;
  amount: number;
  type: 'add' | 'withdraw';
  created_at: number;
}

export interface CreateGoalInput {
  emoji: string;
  name: string;
  target_amount: number;
}

export interface AddTransactionInput {
  goal_id: number;
  amount: number;
  type: 'add' | 'withdraw';
}

// Goal operations
export const goalOperations = {
  getAll: () => {
    return db.prepare('SELECT * FROM goals ORDER BY created_at DESC').all() as Goal[];
  },

  getById: (id: number) => {
    return db.prepare('SELECT * FROM goals WHERE id = ?').get(id) as Goal | undefined;
  },

  create: (input: CreateGoalInput) => {
    const stmt = db.prepare(
      'INSERT INTO goals (emoji, name, target_amount, created_at) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(input.emoji, input.name, input.target_amount, Date.now());
    return result.lastInsertRowid as number;
  },

  updateTargetAmount: (id: number, targetAmount: number) => {
    const stmt = db.prepare('UPDATE goals SET target_amount = ? WHERE id = ?');
    stmt.run(targetAmount, id);
  },

  updateCurrentAmount: (id: number, currentAmount: number) => {
    const stmt = db.prepare('UPDATE goals SET current_amount = ? WHERE id = ?');
    stmt.run(currentAmount, id);
  },

  updateStatus: (id: number, status: 'active' | 'completed' | 'abandoned') => {
    const stmt = db.prepare('UPDATE goals SET status = ? WHERE id = ?');
    stmt.run(status, id);
  },

  delete: (id: number) => {
    const stmt = db.prepare('DELETE FROM goals WHERE id = ?');
    stmt.run(id);
  },
};

// Transaction operations
export const transactionOperations = {
  getByGoalId: (goalId: number) => {
    return db
      .prepare('SELECT * FROM transactions WHERE goal_id = ? ORDER BY created_at DESC')
      .all(goalId) as Transaction[];
  },

  create: (input: AddTransactionInput) => {
    const stmt = db.prepare(
      'INSERT INTO transactions (goal_id, amount, type, created_at) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(input.goal_id, input.amount, input.type, Date.now());

    // Update goal's current amount
    const goal = goalOperations.getById(input.goal_id);
    if (goal) {
      const newAmount = input.type === 'add'
        ? goal.current_amount + input.amount
        : goal.current_amount - input.amount;
      goalOperations.updateCurrentAmount(input.goal_id, Math.max(0, newAmount));

      // Check if goal is completed
      if (newAmount >= goal.target_amount && goal.status === 'active') {
        goalOperations.updateStatus(input.goal_id, 'completed');
      }
    }

    return result.lastInsertRowid as number;
  },
};

export default db;
