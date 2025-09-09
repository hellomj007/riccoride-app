# 🚗 RiccoRide - Trip Management System

A comprehensive web-based trip management system built with HTML, CSS, JavaScript, and Supabase database.

## 🌟 Features

- **Trip Management**: Add and manage Company, Individual, and Outsource trips
- **Vehicle Management**: Manage your fleet vehicles with status tracking
- **Driver Management**: Maintain driver database with contact information
- **Company Management**: Track client companies and their details
- **Financial Tracking**: Monitor revenue, costs, and profit calculations
- **Reports**: Generate monthly, daily, and custom date range reports
- **Real-time Sync**: All data syncs across devices via Supabase database
- **Export Options**: Print reports and export to CSV

## 🚀 Quick Setup

### Phase 1: Database Setup (5 minutes)

1. **Create Supabase Project**
   - Go to [https://supabase.com](https://supabase.com)
   - Click "New Project"
   - Name: "RiccoRide-Production"
   - Choose region closest to you
   - Wait 2 minutes for setup

2. **Create Database Tables**
   - Go to Supabase SQL Editor
   - Copy and paste the SQL schema from `database-schema.sql`
   - Execute the query

3. **Get Database Keys**
   - Go to Settings → API
   - Copy "Project URL"
   - Copy "anon public" key
   - Save these for configuration

### Phase 2: Configuration

1. **Update Database Configuration**
   - Open `js/config.js`
   - Replace `YOUR_SUPABASE_URL_HERE` with your Project URL
   - Replace `YOUR_SUPABASE_KEY_HERE` with your anon public key

2. **Test the Application**
   - Open `index.html` in a web browser
   - The app should connect to your database automatically
   - Sample data will be created if tables are empty

## 📁 Project Structure

```
RiccoRide-App/
├── index.html              # Main dashboard
├── trips.html              # Trip management page
├── manage-data.html         # Vehicle/Driver/Company management
├── reports.html             # Reports and analytics
├── css/
│   └── style.css           # Complete styling
├── js/
│   ├── config.js           # Database configuration
│   ├── database.js         # Database operations
│   └── dashboard.js        # Dashboard functionality
├── data/                   # (Reserved for future use)
├── database-schema.sql     # Database table creation script
└── README.md              # This file
```

## 🗄️ Database Schema

The application uses 4 main tables:

- **companies**: Client company information
- **drivers**: Driver details and contact info
- **vehicles**: Fleet vehicle management
- **trips**: All trip records with financial tracking

## 💰 Financial Tracking

Each trip automatically calculates:
- **Revenue**: Payment received
- **Costs**: Driver cost + Fuel + Maintenance + Toll/Parking + Vendor share
- **Profit**: Revenue - Total Costs

## 📊 Reports Available

1. **Monthly Reports**: Complete month analysis
2. **Daily Reports**: Single day breakdown
3. **Custom Range**: Any date range analysis
4. **Export Options**: Print or CSV export

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy (auto-detects static site)
4. Access via provided URL

### Option 2: Netlify
1. Drag and drop project folder
2. Get instant URL

### Option 3: Local Development
- Simply open `index.html` in any web browser
- Works offline except for database operations

## 🔧 Configuration

### Required Configuration
- Supabase URL and API key in `js/config.js`

### Optional Customizations
- Company name and branding in HTML files
- Color scheme in `css/style.css`
- Currency symbol (currently set to ₹ for Indian Rupees)

## 🛠️ Technical Details

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Public access (add auth if needed)
- **Real-time**: Automatic sync across devices
- **Responsive**: Works on desktop and mobile

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🆘 Troubleshooting

### Database Connection Issues
1. Check if Supabase URL and key are correct in `js/config.js`
2. Verify Supabase project is active
3. Check browser console for error messages

### Data Not Showing
1. Ensure database tables are created properly
2. Check if sample data was inserted
3. Verify network connection

### Reports Not Generating
1. Ensure trips exist in the selected date range
2. Check browser console for JavaScript errors
3. Verify all required form fields are filled

## 🔒 Security Notes

- Current setup uses public access
- For production, consider adding Row Level Security (RLS)
- API keys are public (safe for frontend use)
- Add authentication for multi-user scenarios

## 📈 Future Enhancements

- User authentication system
- GPS tracking integration  
- Mobile app version
- Advanced analytics
- Automated invoice generation
- Client portal access

## 📞 Support

For issues or questions:
1. Check the browser console for error messages
2. Verify database configuration
3. Test with sample data

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for efficient trip management**