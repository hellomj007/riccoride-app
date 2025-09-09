// Database Configuration
const SUPABASE_URL = 'https://xzyfpiyjwuyalxwprfch.supabase.co'; // Your actual URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh6eWZwaXlqd3V5YWx4d3ByZmNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0MjI3ODAsImV4cCI6MjA3Mjk5ODc4MH0.t69i9I58f6UgX9-V0dEdHqlXEgpIgYLI85NbJaFvU34'; // Your actual key

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// App Configuration
const APP_CONFIG = {
    name: 'RiccoRide',
    version: '2.0.0',
    debug: false
};

console.log('✅ Configuration loaded successfully');