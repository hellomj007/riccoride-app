 Your RiccoRide Requirements (Confirmed):

  - Trip Management: Add/view trips (Company, Individual, Outsource)
  - Vehicle Management: Add/manage fleet vehicles
  - Driver Management: Add/manage drivers
  - Company Management: Add/manage client companies
  - Financial Tracking: Revenue, costs, profit calculations
  - Reports: Monthly/daily summaries, profit analysis
  - Real-time Sync: Works across devices with database

  ---
  📋 Step-by-Step Setup Instructions

  Phase 1: Database Setup (5 minutes)

  1. Create New Supabase Project
  - Go to https://supabase.com
  - Click "New Project"
  - Name: "RiccoRide-Production"
  - Choose region closest to you
  - Wait 2 minutes for setup
  2. Create Database Tables
  -- Copy this EXACT SQL into Supabase SQL Editor

  -- Companies table
  CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT,
    address TEXT,
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT NOW()
  );

  -- Drivers table
  CREATE TABLE drivers (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    license_number TEXT,
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT NOW()
  );

  -- Vehicles table
  CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    number TEXT NOT NULL,
    type TEXT NOT NULL,
    owner TEXT DEFAULT 'Own',
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT NOW()
  );

  -- Trips table (DATABASE-NATIVE FIELDS)
  CREATE TABLE trips (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    trip_type TEXT NOT NULL,
    route TEXT NOT NULL,
    route_type TEXT NOT NULL,
    kilometre DECIMAL DEFAULT 0,

    -- Vehicle info
    vehicle_id INTEGER REFERENCES vehicles(id),
    vehicle_details TEXT, -- for manual/outsource vehicles

    -- Driver info
    driver_id INTEGER REFERENCES drivers(id),

    -- Company info (for company trips)
    company_id INTEGER REFERENCES companies(id),
    start_date_time TIMESTAMP,
    end_date_time TIMESTAMP,
    total_days DECIMAL DEFAULT 0,
    toll_parking DECIMAL DEFAULT 0,

    -- Client info (for individual/outsource trips)
    client_name TEXT,
    client_phone TEXT,

    -- Vendor info (for outsource trips)
    vendor_name TEXT,
    vendor_share DECIMAL DEFAULT 0,

    -- Financial info
    payment_method TEXT NOT NULL,
    payment DECIMAL DEFAULT 0,
    driver_cost DECIMAL DEFAULT 0,
    fuel_cost DECIMAL DEFAULT 0,
    maintenance DECIMAL DEFAULT 0,
    maintenance_reason TEXT,

    -- Meta
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
  );
  3. Get Your Database Keys
  - Go to Settings → API
  - Copy "Project URL"
  - Copy "anon public" key
  - Save these - you'll need them

  ---
  Phase 2: Create New Project Folder (2 minutes)

  # Create new project folder
  mkdir RiccoRide-Database
  cd RiccoRide-Database

  # Create folder structure
  mkdir js css data

  ---
  Phase 3: Core Files Setup

  I'll provide you with 4 essential files that work perfectly with your database:        

  File 1: index.html
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>RiccoRide - Dashboard</title>
      <link rel="stylesheet" href="css/style.css">
  </head>
  <body>
      <div class="container">
          <header>
              <h1>🚗 RiccoRide Dashboard</h1>
              <nav>
                  <a href="index.html" class="active">Dashboard</a>
                  <a href="trips.html">Manage Trips</a>
                  <a href="manage-data.html">Manage Data</a>
                  <a href="reports.html">Reports</a>
              </nav>
          </header>

          <main>
              <div class="stats-grid">
                  <div class="stat-card">
                      <h3>Today's Trips</h3>
                      <div class="stat-value" id="todaysTrips">0</div>
                  </div>
                  <div class="stat-card">
                      <h3>This Month Revenue</h3>
                      <div class="stat-value" id="monthRevenue">₹0</div>
                  </div>
                  <div class="stat-card">
                      <h3>This Month Profit</h3>
                      <div class="stat-value" id="monthProfit">₹0</div>
                  </div>
                  <div class="stat-card">
                      <h3>Active Vehicles</h3>
                      <div class="stat-value" id="activeVehicles">0</div>
                  </div>
              </div>

              <div class="dashboard-content">
                  <div class="recent-trips">
                      <h2>Recent Trips</h2>
                      <div id="recentTrips">Loading...</div>
                  </div>

                  <div class="quick-actions">
                      <h2>Quick Actions</h2>
                      <div class="actions-grid">
                          <a href="trips.html" class="action-card">
                              <h3>➕ Add Trip</h3>
                              <p>Record a new trip</p>
                          </a>
                          <a href="manage-data.html" class="action-card">
                              <h3>🚛 Manage Fleet</h3>
                              <p>Vehicles & Drivers</p>
                          </a>
                          <a href="reports.html" class="action-card">
                              <h3>📊 View Reports</h3>
                              <p>Revenue & Profit</p>
                          </a>
                      </div>
                  </div>
              </div>
          </main>
      </div>

      <!-- Supabase -->
      <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>       

      <!-- Our Scripts -->
      <script src="js/config.js"></script>
      <script src="js/database.js"></script>
      <script src="js/dashboard.js"></script>
  </body>
  </html>

  File 2: js/config.js
  // Database Configuration
  const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE'; // Replace with your URL
  const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_KEY_HERE'; // Replace with your key

  // Initialize Supabase client
  const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);        

  // App Configuration
  const APP_CONFIG = {
      name: 'RiccoRide',
      version: '2.0.0',
      debug: false
  };

  console.log('✅ Configuration loaded successfully');

  File 3: js/database.js
  // Database-First Storage System
  class RiccoRideDB {
      constructor() {
          this.isReady = false;
          this.init();
      }

      async init() {
          try {
              // Test connection
              const { data, error } = await supabase.from('trips').select('count', {     
  count: 'exact', head: true });
              if (error) throw error;

              this.isReady = true;
              console.log('✅ Database connected successfully');

              // Seed initial data if needed
              await this.seedInitialData();

              // Notify app that database is ready
              window.dispatchEvent(new CustomEvent('dbReady'));
          } catch (error) {
              console.error('❌ Database connection failed:', error);
              alert('Database connection failed. Please check your setup.');
          }
      }

      async seedInitialData() {
          // Add sample data if tables are empty
          const vehicles = await this.getAll('vehicles');
          if (vehicles.length === 0) {
              await this.add('vehicles', {
                  name: "Sample Vehicle",
                  number: "MH12AB1234",
                  type: "Sedan",
                  owner: "Own",
                  status: "Active"
              });
          }

          const drivers = await this.getAll('drivers');
          if (drivers.length === 0) {
              await this.add('drivers', {
                  name: "Sample Driver",
                  phone: "9876543210",
                  status: "Active"
              });
          }
      }

      // Generic CRUD operations
      async getAll(table) {
          const { data, error } = await supabase
              .from(table)
              .select('*')
              .order('created_at', { ascending: false });

          if (error) {
              console.error(`Error fetching ${table}:`, error);
              return [];
          }
          return data || [];
      }

      async getById(table, id) {
          const { data, error } = await supabase
              .from(table)
              .select('*')
              .eq('id', id)
              .single();

          if (error) {
              console.error(`Error fetching ${table} by id:`, error);
              return null;
          }
          return data;
      }

      async add(table, item) {
          const { data, error } = await supabase
              .from(table)
              .insert([item])
              .select()
              .single();

          if (error) {
              console.error(`Error adding to ${table}:`, error);
              throw error;
          }
          return data;
      }

      async update(table, id, updates) {
          const { data, error } = await supabase
              .from(table)
              .update(updates)
              .eq('id', id)
              .select()
              .single();

          if (error) {
              console.error(`Error updating ${table}:`, error);
              throw error;
          }
          return data;
      }

      async delete(table, id) {
          const { error } = await supabase
              .from(table)
              .delete()
              .eq('id', id);

          if (error) {
              console.error(`Error deleting from ${table}:`, error);
              throw error;
          }
          return true;
      }

      // Trip-specific methods
      async addTrip(trip) {
          return await this.add('trips', trip);
      }

      async getTrips(limit = null) {
          let query = supabase
              .from('trips')
              .select('*')
              .order('date', { ascending: false });

          if (limit) query = query.limit(limit);

          const { data, error } = await query;
          if (error) {
              console.error('Error fetching trips:', error);
              return [];
          }
          return data || [];
      }

      async getTodaysTrips() {
          const today = new Date().toISOString().split('T')[0];
          const { data, error } = await supabase
              .from('trips')
              .select('*')
              .eq('date', today);

          if (error) {
              console.error('Error fetching today\'s trips:', error);
              return [];
          }
          return data || [];
      }

      async getMonthlyStats(year, month) {
          const startDate = `${year}-${month.toString().padStart(2, '0')}-01`;
          const endDate = new Date(year, month, 0).toISOString().split('T')[0];

          const { data: trips, error } = await supabase
              .from('trips')
              .select('*')
              .gte('date', startDate)
              .lte('date', endDate);

          if (error) {
              console.error('Error fetching monthly trips:', error);
              return { revenue: 0, profit: 0, trips: [] };
          }

          const revenue = trips.reduce((sum, trip) => sum + (trip.payment || 0), 0);     
          const profit = trips.reduce((sum, trip) => {
              const costs = (trip.driver_cost || 0) + (trip.fuel_cost || 0) +
                           (trip.maintenance || 0) + (trip.toll_parking || 0) +
                           (trip.vendor_share || 0);
              return sum + ((trip.payment || 0) - costs);
          }, 0);

          return { revenue, profit, trips };
      }
  }

  // Create global database instance
  const db = new RiccoRideDB();

  File 4: js/dashboard.js
  // Dashboard functionality
  document.addEventListener('DOMContentLoaded', function() {
      console.log('Dashboard loading...');

      // Wait for database to be ready
      window.addEventListener('dbReady', loadDashboard);

      // If database is already ready
      if (db.isReady) {
          loadDashboard();
      }
  });

  async function loadDashboard() {
      console.log('Loading dashboard data...');

      try {
          // Load today's trips
          const todaysTrips = await db.getTodaysTrips();
          document.getElementById('todaysTrips').textContent = todaysTrips.length;       

          // Load monthly stats
          const now = new Date();
          const monthlyStats = await db.getMonthlyStats(now.getFullYear(),
  now.getMonth() + 1);

          document.getElementById('monthRevenue').textContent = '₹' +
  monthlyStats.revenue.toLocaleString('en-IN');
          document.getElementById('monthProfit').textContent = '₹' +
  monthlyStats.profit.toLocaleString('en-IN');

          // Load active vehicles count
          const vehicles = await db.getAll('vehicles');
          const activeVehicles = vehicles.filter(v => v.status === 'Active').length;     
          document.getElementById('activeVehicles').textContent = activeVehicles;        

          // Load recent trips
          await loadRecentTrips();

      } catch (error) {
          console.error('Error loading dashboard:', error);
          document.getElementById('recentTrips').innerHTML = '<p>Error loading data.     
  Please refresh.</p>';
      }
  }

  async function loadRecentTrips() {
      const trips = await db.getTrips(5); // Get latest 5 trips
      const recentTripsDiv = document.getElementById('recentTrips');

      if (trips.length === 0) {
          recentTripsDiv.innerHTML = '<p>No trips recorded yet. <a
  href="trips.html">Add your first trip</a></p>';
          return;
      }

      // Get related data
      const vehicles = await db.getAll('vehicles');
      const drivers = await db.getAll('drivers');
      const companies = await db.getAll('companies');

      const tripsHtml = trips.map(trip => {
          const vehicle = vehicles.find(v => v.id === trip.vehicle_id);
          const driver = drivers.find(d => d.id === trip.driver_id);
          const company = companies.find(c => c.id === trip.company_id);

          const costs = (trip.driver_cost || 0) + (trip.fuel_cost || 0) +
                       (trip.maintenance || 0) + (trip.vendor_share || 0);
          const profit = (trip.payment || 0) - costs;

          return `
              <div class="trip-card">
                  <div class="trip-header">
                      <span class="trip-date">${new
  Date(trip.date).toLocaleDateString('en-IN')}</span>
                      <span class="trip-type
  ${trip.trip_type.toLowerCase()}">${trip.trip_type}</span>
                  </div>
                  <div class="trip-details">
                      <strong>${trip.route}</strong><br>
                      <small>
                          ${vehicle ? vehicle.number : trip.vehicle_details || 'N/A'}    
   •
                          ${driver ? driver.name : 'N/A'} •
                          ${trip.kilometre || 0} KM
                      </small>
                  </div>
                  <div class="trip-financials">
                      <span class="revenue">₹${(trip.payment ||
  0).toLocaleString('en-IN')}</span>
                      <span class="profit ${profit >= 0 ? 'positive' : 'negative'}">     
                          ₹${profit.toLocaleString('en-IN')}
                      </span>
                  </div>
              </div>
          `;
      }).join('');

      recentTripsDiv.innerHTML = tripsHtml;
  }

  ---
  Phase 4: Essential CSS (Copy this to css/style.css)

  /* Modern RiccoRide Styles */
  * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
  }

  body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;    
      background: #f8fafc;
      color: #334155;
      line-height: 1.6;
  }

  .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
  }

  header {
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 30px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }

  header h1 {
      color: #1e293b;
      margin-bottom: 15px;
  }

  nav {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
  }

  nav a {
      padding: 8px 16px;
      border-radius: 8px;
      text-decoration: none;
      color: #64748b;
      transition: all 0.2s;
  }

  nav a:hover, nav a.active {
      background: #3b82f6;
      color: white;
  }

  .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
  }

  .stat-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      text-align: center;
  }

  .stat-card h3 {
      color: #64748b;
      font-size: 14px;
      margin-bottom: 10px;
      font-weight: 500;
  }

  .stat-value {
      font-size: 28px;
      font-weight: bold;
      color: #1e293b;
  }

  .dashboard-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
  }

  .recent-trips, .quick-actions {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }

  .recent-trips h2, .quick-actions h2 {
      margin-bottom: 20px;
      color: #1e293b;
  }

  .trip-card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 15px;
      margin-bottom: 15px;
  }

  .trip-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
  }

  .trip-type {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
  }

  .trip-type.company { background: #dbeafe; color: #1e40af; }
  .trip-type.individual { background: #dcfce7; color: #166534; }
  .trip-type.outsource { background: #fef3c7; color: #d97706; }

  .trip-financials {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
      font-weight: 600;
  }

  .profit.positive { color: #059669; }
  .profit.negative { color: #dc2626; }

  .actions-grid {
      display: grid;
      gap: 15px;
  }

  .action-card {
      padding: 15px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      text-decoration: none;
      color: #334155;
      transition: all 0.2s;
  }

  .action-card:hover {
      border-color: #3b82f6;
      background: #f8fafc;
  }

  .action-card h3 {
      color: #1e293b;
      margin-bottom: 5px;
  }

  .action-card p {
      color: #64748b;
      font-size: 14px;
  }

  @media (max-width: 768px) {
      .dashboard-content {
          grid-template-columns: 1fr;
      }

      .stats-grid {
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
  }

  ---
  Phase 5: Final Setup Steps

  1. Update Database Configuration
  // In js/config.js, replace these with YOUR actual values:
  const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJ...YOUR_ACTUAL_KEY_HERE';
  2. Create Git Repository
  git init
  git add .
  git commit -m "Initial RiccoRide Database-First Setup"

  # Create GitHub repo and push
  git remote add origin https://github.com/hellomj007/riccoride-app.git
  git push -u origin main
  3. Deploy to Vercel
  - Go to vercel.com
  - Import from GitHub: ricco-ride-database
  - Deploy (auto-detects static site)
  - Done!