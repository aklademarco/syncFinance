# 💰 SyncFinance

A modern, comprehensive personal finance management application built with React and Tailwind CSS. Track your expenses, manage budgets, generate reports, and take control of your financial life with an intuitive dark/light mode interface.

![SyncFinance Banner](public/syncfinance_logo.svg)

## 🚀 Features

### 📊 **Dashboard**
- Interactive expense breakdown charts (Bar & Pie charts)
- Income vs Expenses trend analysis
- Real-time financial overview cards
- Dark/Light mode chart support

### 💸 **Transaction Management**
- Add, edit, and delete transactions
- Categorized expense tracking
- Modal-based transaction forms
- Transaction history with filtering

### 🎯 **Budget Planning**
- Create and manage category budgets
- Visual progress bars for budget tracking
- Budget vs actual spending comparison
- Overspending alerts and indicators

### 📋 **Comprehensive Reports**
- Generate detailed financial reports
- Export to PDF and Excel formats
- Monthly, quarterly, and yearly reporting
- Visual data representation

### 👤 **User Profile**
- Personal information management
- App preferences and settings
- Notification preferences
- Security settings with 2FA support

### 🔔 **Notifications**
- Real-time financial alerts
- Customizable notification types
- Search and filter notifications
- Budget and spending alerts

### 💝 **Support Developer**
- Multiple payment methods (PayPal, Stripe, Mobile Money)
- Secure donation processing
- Support development and maintenance

### 🎨 **Theme System**
- Light/Dark/Auto theme modes
- System preference detection
- Persistent theme settings
- Comprehensive component theming

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Lucide React
- **Export**: jsPDF + xlsx
- **State Management**: React Context API
- **Development**: ESLint + PostCSS

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aklademarco/syncFinance.git
   cd syncFinance
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Additional commands
npm run audit        # Security audit
npm install          # Install dependencies
```

## 📁 Project Structure

```
syncFinance/
├── public/                 # Static assets
│   ├── syncfinance_logo.svg
│   └── ...
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TransactionForm.jsx
│   │   ├── Budget.jsx
│   │   ├── Reports.jsx
│   │   ├── Profile.jsx
│   │   ├── Notifications.jsx
│   │   ├── Donate.jsx
│   │   └── ThemeToggle.jsx
│   ├── contexts/          # React contexts
│   │   └── ThemeContext.jsx
│   ├── hooks/             # Custom hooks
│   │   └── useTheme.js
│   ├── assets/            # Images and assets
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎯 Core Features

### Financial Tracking
- **Income & Expense Management**: Comprehensive transaction tracking
- **Category-based Organization**: Organize finances by categories
- **Budget Management**: Set and track budgets with visual indicators
- **Real-time Calculations**: Automatic balance and savings calculations

### Data Visualization
- **Interactive Charts**: Bar, line, and pie charts for data visualization
- **Export Capabilities**: PDF and Excel export functionality
- **Responsive Design**: Charts adapt to different screen sizes
- **Theme-aware Charts**: Chart text colors adapt to dark/light themes

### User Experience
- **Dark/Light Mode**: Complete theming system with auto-detection
- **Responsive Design**: Mobile-first responsive layout
- **Fast Navigation**: React Router for smooth page transitions
- **Search Functionality**: Global search across transactions and data

## 🌙 Theme System

SyncFinance includes a comprehensive theme system:

- **Light Mode**: Clean, professional light interface
- **Dark Mode**: Easy-on-the-eyes dark interface
- **Auto Mode**: Automatically follows system preferences
- **Persistent Settings**: Theme preferences saved locally

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Great experience on tablets
- **Desktop Enhanced**: Full features on desktop
- **Touch Friendly**: Touch-optimized interactions

## 🔒 Security Features

- **Data Privacy**: All data stored locally
- **No External Dependencies**: Core functionality works offline
- **Secure Exports**: Safe PDF and Excel generation
- **Input Validation**: Form validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Aklade Marco**
- GitHub: [@aklademarco](https://github.com/aklademarco)
- Email: aklademarco2@gmail.com

## 🙏 Acknowledgments

- Thanks to all contributors and users
- Built with modern web technologies
- Inspired by the need for better personal finance management

## 📊 Stats

- **Components**: 10+ React components
- **Features**: 7+ major features
- **Themes**: 3 theme modes
- **Export Formats**: PDF & Excel
- **Chart Types**: Bar, Line, Pie charts

---

**Made with ❤️ for better financial management**

[![GitHub stars](https://img.shields.io/github/stars/aklademarco/syncFinance?style=social)](https://github.com/aklademarco/syncFinance/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/aklademarco/syncFinance?style=social)](https://github.com/aklademarco/syncFinance/network)
[![GitHub issues](https://img.shields.io/github/issues/aklademarco/syncFinance)](https://github.com/aklademarco/syncFinance/issues)
