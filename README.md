# Restaurant Management System

A comprehensive restaurant business management system built with React, TypeScript, Vite, and Tailwind CSS. This application uses localStorage for data persistence.

## Project Overview

**Project Type**: React + TypeScript Modern Web Application  
**Data Storage**: localStorage (frontend-only solution)  
**Currency**: Bangladeshi Taka (৳)

## Features

### Authentication & Authorization
- Login with mobile number and password
- Role-based access control (Manager and Partner)
- Default administrator account: 01773342344 / admin1234

### User Roles & Permissions

**Manager Role**:
- View-only access
- Can access: Dashboard, Income, Expenses, Due, Staff, Item List pages
- Cannot edit or delete any data

**Partner Role**:
- Full administrative access
- Can access all pages
- Can create, edit, and delete all data
- Can manage users and change roles

### Core Functionality

1. **Dashboard**: Overview of business metrics and recent activities with date range filtering
2. **Income Tracking**: Add, view, and delete daily income entries with date range filtering
3. **Expenses Tracking**: Add, view, and delete daily expense entries with date range filtering
4. **Due Tracking**: Monitor outstanding customer or vendor dues with date range filtering
5. **Item List Management**: CRUD operations for menu items with prices
6. **Dividend Distribution**: Automatically distribute dividends to all partners based on their share percentages; dividends are also recorded as expenses; view distribution history with date range filtering
7. **Partners Management**: Track partner investments and share percentages
8. **Staff Management**: Manage staff profiles, positions, and salaries
9. **Reports**: Financial analytics with line and bar charts, PDF export, and date range filtering
10. **User Management**: Create new user accounts with role assignment

### Advanced Features

**Date Range Filtering**:
- Dashboard: Filter income, expense, and due data by date range
- Income Page: Filter income entries by custom date ranges
- Expenses Page: Filter expense entries by custom date ranges
- Due Page: Filter due entries by custom date ranges
- Dividends Page: Filter dividend distributions by custom date ranges
- Reports: Analyze financial data for specific periods

**PDF Export**:
- Export complete financial reports with income and expense tables
- Includes summary statistics and period information
- Customizable filename based on selected date range

**Data Visualization**:
- Line Chart: Income vs Expenses trend analysis
- Bar Chart: Financial summary comparison

## Tech Stack

### Core Dependencies
- **React**: 18.3.1 - UI library
- **TypeScript**: 5.8.3 - Type safety
- **Vite**: 7.0.0 - Build tool
- **Tailwind CSS**: 3.4.17 - Styling
- **React Router DOM**: 6.30.1 - Routing
- **Zustand**: 4.4.7 - State management

### UI & Visualization
- **Chart.js**: 4.4.7 with react-chartjs-2: 5.3.1 - Data visualization
- **jsPDF**: 2.5.2 with jspdf-autotable: 3.8.4 - PDF export functionality
- **Framer Motion**: 11.0.8 - Animations
- **Lucide React**: Icon library
- **date-fns**: Date formatting and manipulation

## Project Structure

```
src/
├── App.tsx                     # Main app component with routing
├── main.tsx                   # Application entry point
├── index.css                  # Global styles
├── types/
│   └── index.ts               # TypeScript type definitions
├── store/
│   ├── authStore.ts           # Authentication state management
│   └── dataStore.ts           # Business data state management
├── utils/
│   └── initData.ts            # Default data initialization
├── components/
│   └── DateRangeFilter.tsx    # Reusable date range filter component
├── layouts/
│   └── DashboardLayout.tsx    # Main layout with sidebar
├── pages/
│   ├── LoginPage.tsx          # Login page
│   ├── DashboardPage.tsx      # Dashboard with date filtering
│   ├── IncomePage.tsx         # Income tracking
│   ├── ExpensesPage.tsx       # Expenses tracking
│   ├── DuePage.tsx            # Due tracking
│   ├── ItemListPage.tsx       # Menu items management
│   ├── PartnersPage.tsx       # Partners management
│   ├── DividendsPage.tsx      # Dividend distribution
│   ├── StaffPage.tsx          # Staff management
│   ├── ReportsPage.tsx        # Financial reports with PDF export
│   └── UsersPage.tsx          # User account management
```

## Data Storage Structure

All data is stored in localStorage with the following keys:

- `users`: User accounts array
- `currentUser`: Currently logged-in user
- `items`: Menu items array
- `incomes`: Income entries array
- `expenses`: Expense entries array
- `dues`: Due entries array
- `partners`: Business partners array
- `dividends`: Dividend distribution records array
- `staffs`: Staff members array

## Key Components

### DateRangeFilter Component
Reusable component for date range selection with:
- Start date and end date pickers
- Reset functionality
- Shared across Dashboard and Reports pages

### Reports Page Features
- **Date Range Filtering**: Filter financial data by custom date ranges
- **PDF Export**: Generate comprehensive financial reports with income, expenses, and due entries
- **Line Chart**: Visualize income, expenses, and due trends over time
- **Bar Chart**: Compare total income, expenses, due, and profit
- **Summary Statistics**: Display total income, expenses, due, and profit/loss

### Dashboard Features
- **Date Range Filtering**: View metrics for specific periods
- **Real-time Statistics**: Income, expenses, due, and profit
- **Profit Calculation**: Profit = Total Income - Total Expenses - Total Due
- **Recent Activity**: Latest income, expense, and due entries (filtered by date range)
- **Quick Stats**: Menu items, partners, staff, and due entries counts

## Development Commands

- **Install dependencies**: `npm install`
- **Build for production**: `npm run build`
- **Build output**: `dist/` directory

## PWA (Progressive Web App) Features

This application is configured as a PWA with full offline capabilities:

### Offline Functionality
- **Service Worker**: Caches all assets for offline access (`public/sw.js`)
- **Cache Strategy**: Cache-first for static assets, network-first for HTML with offline fallback
- **Installation**: Users can install the app on their device like a native app
- **Manifest**: App metadata and icons configured in `public/manifest.json`

### PWA Files
- `public/manifest.json`: PWA manifest with app metadata, icons, and theme colors
- `public/sw.js`: Service worker for offline caching and asset management
- `public/musafir-logo-192.png` & `public/musafir-logo-512.png`: App icons for installation
- Service worker registration in `src/main.tsx`
- PWA meta tags in `index.html`

### Deployment Requirements
When deploying, ensure:
- All PWA files (`manifest.json`, `sw.js`, icon files) are served from the root directory
- Service worker is served with correct MIME type (`application/javascript`)
- HTTPS is enabled (required for service workers, except localhost)

## Default Credentials

- **Mobile**: 01773342344
- **Password**: admin1234
- **Role**: Partner (Full Access)

## Important Notes

### localStorage Limitations
⚠️ **Data Persistence**: All data is stored in browser localStorage. Data will be lost if:
- Browser cache is cleared
- User uses incognito/private mode
- Different browser or device is used

### Role-Based Access
- Managers have read-only access to specific pages
- Partners have full CRUD access to all features
- User role is checked on both route and component levels

### Build Configuration
- Entry point: `src/main.tsx` (DO NOT MODIFY in index.html)
- Vite handles all build optimization
- Production build creates optimized assets in `dist/`

### Dividend Distribution
- **Automatic Calculation**: Enter total dividend amount and date, system automatically calculates each partner's share based on their percentage
- **Distribution Preview**: Shows preview of how the amount will be split among partners before confirmation
- **Expense Recording**: Each dividend distribution is automatically recorded as an expense entry
- **History Tracking**: View all dividend distributions grouped by date with partner breakdown; you can now delete an entire distribution batch per date when corrections are needed

### PDF Export Implementation
- Uses jsPDF for PDF generation
- Includes jspdf-autotable for formatted tables
- Exports both income and expense data with summaries
- Automatic filename generation based on date range

## Future Enhancements Considerations

For production deployment, consider:
- Backend integration with database (Youware Backend recommended)
- Real authentication system with JWT tokens
- API endpoints for data operations
- Multi-device data synchronization
- Data backup and recovery mechanisms
- Advanced analytics and forecasting
