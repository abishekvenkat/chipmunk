# 🐿️ Chipmunk

**Save for your dreams, one acorn at a time.**

Chipmunk is a beautiful, intuitive savings goal tracker that helps you visualize your progress and stay motivated to reach your financial targets. Whether you're saving for a new laptop, a dream vacation, or building an emergency fund, Chipmunk makes the journey engaging and rewarding.

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **🎯 Goal Management**: Create unlimited savings goals with custom names, emojis, and target amounts
- **📊 Visual Progress**: Track your progress with beautiful progress bars and percentage indicators
- **💰 Transaction Tracking**: Add or withdraw funds and view complete transaction history
- **🎉 Celebrations**: Enjoy confetti animations when you reach your goals
- **😢 Empathy**: Thoughtful animations when you need to abandon a goal
- **📥 Export/Import**: Backup your data as JSON and restore it anytime
- **🌓 Theme Support**: Automatically adapts to your system's light or dark theme
- **💾 Local Storage**: All data stored locally in SQLite - your privacy is protected

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abishekvenkat/chipmunk.git
   cd chipmunk
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 📖 How to Use

### Creating a Goal

1. Click the "Add Goal" button in the header
2. Choose an emoji that represents your goal
3. Enter a descriptive name (e.g., "New Laptop", "Dream Vacation")
4. Set your target amount
5. Click "Create Goal"

### Managing Your Goals

- **View Progress**: Each goal card shows your current progress, percentage complete, and days since creation
- **Add Money**: Click on a goal card to open details, enter an amount, and click "Add"
- **Withdraw Money**: Click on a goal card, enter an amount, and click "Withdraw"
- **Edit Target**: In the goal details, click "Edit" next to the target amount to adjust your goal
- **Give Up**: If circumstances change, you can abandon a goal (this triggers a thoughtful animation)

### Transaction History

Each goal maintains a complete history of all deposits and withdrawals with timestamps, helping you track your savings behavior over time.

### Export & Import

- **Export**: Click the download icon to save all your goals and transactions as a JSON file
- **Import**: Click the upload icon to restore data from a previously exported JSON file

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Database**: SQLite with [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- **Emoji Picker**: [emoji-picker-react](https://github.com/ealush/emoji-picker-react)
- **Animations**: [canvas-confetti](https://github.com/catdad/canvas-confetti)

## 📁 Project Structure

```
chipmunk/
├── app/
│   ├── api/
│   │   ├── goals/          # Goal CRUD operations
│   │   ├── export/         # Data export endpoint
│   │   └── import/         # Data import endpoint
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── AddGoalModal.tsx    # Create new goal modal
│   ├── GoalCard.tsx        # Goal progress card
│   ├── GoalDetailModal.tsx # Goal details & transactions
│   └── AboutModal.tsx      # About dialog
├── lib/
│   └── db.ts               # SQLite database operations
└── chipmunk.db             # SQLite database (created on first run)
```

## 🎨 Features in Detail

### Automatic Goal Completion

When you add funds that reach or exceed your target amount, the goal automatically marks as completed and triggers a celebration animation with confetti!

### Smart Validation

- Cannot withdraw more than the current amount
- Target amounts must be positive
- All amounts support decimal values for precise tracking

### Data Persistence

All your data is stored locally in a SQLite database file (`chipmunk.db`). Your data never leaves your computer unless you explicitly export it.

### Responsive Design

Chipmunk works beautifully on desktop, tablet, and mobile devices. The layout automatically adjusts to provide the best experience on any screen size.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Shadcn UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Emoji support from [emoji-picker-react](https://github.com/ealush/emoji-picker-react)

## 📧 Support

If you encounter any issues or have questions, please file an issue on GitHub.

---

**Made with ❤️ for everyone working toward their financial goals**
