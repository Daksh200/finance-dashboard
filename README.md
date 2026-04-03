# 💰 Finance Dashboard

A modern, responsive finance dashboard built with React, Vite, Tailwind CSS, and Recharts. Perfect for tracking personal finances with beautiful charts, insights, and easy transaction management.

---

## 🚀 Features

### 📊 Dashboard Overview
- **Summary Cards**: See your total balance, income, and expenses at a glance
- **Balance Chart**: Interactive line chart showing how your balance changes over time
- **Expense Breakdown**: Pie chart showing where your money goes by category
- **Transaction Table**: Complete transaction history with powerful search and filters

### 💡 Smart Insights
- **Top Spending Category**: Find out where you spend the most money
- **Monthly Comparison**: Compare this month's spending with last month
- **Spending Trends**: See your spending patterns over the last 7 days
- **Financial Tips**: Get helpful insights about your spending habits

### 🔐 User Roles & Permissions
- **Admin**: Full control - can view, add, and delete transactions
- **Manager**: Can view and manage financial data
- **Analyst**: Read-only access with full analytics
- **Viewer**: Basic read-only access to the dashboard

### 🎨 Modern UI/UX
- **Dark Mode**: Switch between light and dark themes
- **Mobile Friendly**: Works perfectly on phones, tablets, and desktops
- **Smart Search**: Find transactions instantly with real-time search
- **Advanced Filters**: Filter by income/expense type
- **Smooth Animations**: Beautiful transitions and hover effects
- **Loading States**: Skeleton loaders and spinners for better UX

### 💾 Smart Data Management
- **Auto-Save**: Everything saves automatically to your browser
- **Real-time Updates**: See changes instantly
- **Data Export**: Download your data as CSV or JSON files
- **Offline Ready**: Works without internet connection

---

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and concurrent features
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Beautiful, responsive charts
- **TypeScript** - Type-safe JavaScript
- **React Context** - Simple state management
- **localStorage** - Client-side data persistence

---

## � Getting Started

### Quick Start

1. **Clone or download** this repository
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser** to `http://localhost:5173`

That's it! Your finance dashboard is now running locally.

### Prerequisites

- **Node.js** version 16 or higher
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## � Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Layout.tsx                 # Main app layout with sidebar
│   │   ├── SummaryCard.tsx            # Financial summary cards
│   │   ├── BalanceChart.tsx           # Balance over time chart
│   │   ├── ExpensePieChart.tsx        # Expense breakdown chart
│   │   ├── TransactionsTable.tsx      # Transaction list with filters
│   │   ├── InsightsSection.tsx        # Financial insights & analytics
│   │   ├── AddTransactionModal.tsx    # Add new transaction form
│   │   ├── ExportData.tsx             # Data export functionality
│   │   ├── Modal.tsx                  # Reusable modal component
│   │   ├── ToastContainer.tsx         # Toast notification system
│   │   ├── ConfirmationDialog.tsx     # Confirmation dialogs
│   │   ├── SearchInput.tsx            # Search input component
│   │   ├── LoadingSpinner.tsx         # Loading spinner
│   │   ├── Skeleton.tsx               # Skeleton loading components
│   │   └── ErrorBoundary.tsx          # Error boundary component
│   ├── pages/
│   │   └── Dashboard.tsx              # Main dashboard page
│   ├── context/
│   │   ├── FinanceContext.tsx         # Global finance state
│   │   └── ToastContext.tsx           # Toast notification state
│   ├── data/
│   │   └── mockData.ts                # Sample data & calculations
│   ├── utils/
│   │   └── insightsHelpers.ts         # Financial calculations
│   ├── App.tsx                        # Main app component
│   ├── main.tsx                       # App entry point
│   ├── App.css                        # Additional styles
│   └── index.css                      # Global styles
├── public/
├── index.html                         # HTML template
├── package.json                       # Dependencies & scripts
├── vite.config.ts                     # Vite configuration
├── tailwind.config.js                 # Tailwind configuration
├── postcss.config.js                  # PostCSS configuration
└── README.md                          # This file
```

---

## 🎯 How It Works

### Smart State Management
The app uses React Context to manage all your financial data:
```typescript
const { 
  transactions, 
  userRole, 
  isDarkMode, 
  addTransaction,
  deleteTransaction
} = useFinance();
```

### Role-Based Permissions
- **Admin**: Full access to add, edit, and delete transactions
- **Manager**: Can view and manage financial data
- **Analyst**: Read-only with full analytics access
- **Viewer**: Basic dashboard viewing

### Auto-Save Feature
- All transactions automatically save to your browser's localStorage
- Your theme preference (light/dark mode) is remembered
- Data persists between browser sessions

### Beautiful Charts & Analytics
- **Balance Chart**: See how your money changes over time
- **Expense Pie Chart**: Understand where your money goes
- **Monthly Insights**: Compare spending patterns
- **Trend Analysis**: 7-day spending trends

---

## 🎨 Design & UX

### Color Scheme
- **Primary**: Indigo (#4F46E5) for main actions
- **Success**: Green (#16A34A) for positive indicators
- **Danger**: Red (#DC2626) for warnings/deletions
- **Background**: Clean whites and grays

### Modern Features
- Rounded corners and soft shadows
- Smooth hover animations
- Skeleton loading states
- Responsive grid layouts
- Mobile-first design

---

## 🚀 Deployment

### Build for Production

1. **Create production build**:
   ```bash
   npm run build
   ```

2. **Preview the build**:
   ```bash
   npm run preview
   ```

### Deploy Options

#### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

#### Netlify
1. Build the project
2. Drag & drop the `dist` folder to Netlify
3. Site is live instantly

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Run `npm run deploy`

---

## 🐛 Troubleshooting

### Common Issues

**Port 5173 already in use?**
```bash
npm run dev -- --port 5174
```

**Dependencies won't install?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Data not saving?**
```javascript
// Clear localStorage and refresh
localStorage.clear()
location.reload()
```

**Charts not showing?**
- Check browser console for errors
- Verify Recharts is properly installed
- Try refreshing the page

---

## 📈 Future Enhancements

- [ ] User authentication system
- [ ] Multiple currency support
- [ ] Budget planning features
- [ ] Receipt scanning with OCR
- [ ] Financial goal tracking
- [ ] Email/SMS notifications
- [ ] Data import from banks
- [ ] Advanced reporting & analytics

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

*Version 1.0.0 - April 2026*"# finance-dashboard" 
