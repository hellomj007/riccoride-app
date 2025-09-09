// Database-First Storage System
class RiccoRideDB {
    constructor() {
        this.isReady = false;
        this.init();
    }

    async init() {
        try {
            // Test connection
            const { data, error } = await supabase.from('trips').select('count', { count: 'exact', head: true });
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