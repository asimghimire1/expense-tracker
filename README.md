# Budget Splitter - Expense Tracker

A modern expense tracking application that helps you split your 1 Lakh budget between Cash and Bank payments.

## Features

- **Budget Management**: Set and adjust your total budget
- **Expense Tracking**: Record expenses with date, description, amount, and payment method
- **Payment Methods**: Categorize expenses as Cash or Bank transfers
- **Dashboard**: View summary cards for remaining budget, total spent, and breakdown by payment method
- **Data Persistence**: All data is automatically saved to your browser's local storage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## Setup Instructions

### 1. Install Dependencies

Open PowerShell in the project folder and run:

```powershell
npm install
```

### 2. Start Development Server

```powershell
npm run dev
```

This will automatically open the application in your default browser at `http://localhost:5173`

### 3. Build for Production

To create an optimized production build:

```powershell
npm run build
```

The built files will be in the `dist` folder.

## How to Use

1. **Set Your Budget**: Enter your total budget in the top-right corner (default is 100,000 Rs.)
2. **Add Expenses**: 
   - Enter what the expense is for
   - Enter the amount
   - Choose payment method (Bank or Cash)
   - Click "Add to Sheet"
3. **View History**: All expenses are displayed in the table below
4. **Delete Expenses**: Click the trash icon to remove an expense
5. **Data Persists**: Close and reopen the browser - your data will still be there!

## Data Storage

- Data is stored in your browser's **localStorage**
- No account or login required
- Data stays on your computer - not shared with any server
- Clear browser data will erase the expense history

## Technology Stack

- **React 18**: UI framework
- **Vite**: Fast build tool
- **Tailwind CSS**: Styling
- **lucide-react**: Icons
- **localStorage**: Data persistence

## Troubleshooting

### Application not opening in browser?
- Make sure no other application is using port 5173
- Manually open `http://localhost:5173` in your browser

### Data not persisting?
- Check if localStorage is enabled in your browser
- Try clearing browser cache and starting fresh
- Private/Incognito mode may not persist data

### Port already in use?
Edit `vite.config.js` and change the port number:
```javascript
server: {
  port: 5174,  // Change this to another number
  open: true
}
```

## File Structure

```
budget-splitter/
├── src/
│   ├── App.jsx          # Main component
│   ├── main.jsx         # React entry point
│   └── index.css        # Styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS config
└── postcss.config.js    # PostCSS config
```

## Notes

- The application works completely offline
- No internet connection required after initial setup
- All calculations are done locally in your browser
- Currency format is set to Nepali Rupees (Rs.)

Enjoy tracking your expenses! 💰
