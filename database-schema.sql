-- RiccoRide Database Schema
-- Copy and paste this entire script into Supabase SQL Editor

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

-- Create indexes for better performance
CREATE INDEX idx_trips_date ON trips(date);
CREATE INDEX idx_trips_type ON trips(trip_type);
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_drivers_status ON drivers(status);
CREATE INDEX idx_companies_status ON companies(status);

-- Insert sample data (optional - will be handled by application)
INSERT INTO vehicles (name, number, type, owner, status) VALUES
('Sample Vehicle', 'MH12AB1234', 'Sedan', 'Own', 'Active');

INSERT INTO drivers (name, phone, status) VALUES
('Sample Driver', '9876543210', 'Active');

INSERT INTO companies (name, contact_person, phone, status) VALUES
('Sample Company', 'John Doe', '9876543210', 'Active');

-- Success message
DO $$ 
BEGIN 
    RAISE NOTICE 'RiccoRide database schema created successfully!'; 
END $$;