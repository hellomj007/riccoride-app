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
        const monthlyStats = await db.getMonthlyStats(now.getFullYear(), now.getMonth() + 1);

        document.getElementById('monthRevenue').textContent = '₹' + monthlyStats.revenue.toLocaleString('en-IN');
        document.getElementById('monthProfit').textContent = '₹' + monthlyStats.profit.toLocaleString('en-IN');

        // Load active vehicles count
        const vehicles = await db.getAll('vehicles');
        const activeVehicles = vehicles.filter(v => v.status === 'Active').length;
        document.getElementById('activeVehicles').textContent = activeVehicles;

        // Load recent trips
        await loadRecentTrips();

    } catch (error) {
        console.error('Error loading dashboard:', error);
        document.getElementById('recentTrips').innerHTML = '<p>Error loading data. Please refresh.</p>';
    }
}

async function loadRecentTrips() {
    const trips = await db.getTrips(5); // Get latest 5 trips
    const recentTripsDiv = document.getElementById('recentTrips');

    if (trips.length === 0) {
        recentTripsDiv.innerHTML = '<p>No trips recorded yet. <a href="trips.html">Add your first trip</a></p>';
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
                    <span class="trip-date">${new Date(trip.date).toLocaleDateString('en-IN')}</span>
                    <span class="trip-type ${trip.trip_type.toLowerCase()}">${trip.trip_type}</span>
                </div>
                <div class="trip-details">
                    <strong>${trip.route}</strong><br>
                    <small>
                        ${vehicle ? vehicle.number : trip.vehicle_details || 'N/A'} •
                        ${driver ? driver.name : 'N/A'} •
                        ${trip.kilometre || 0} KM
                    </small>
                </div>
                <div class="trip-financials">
                    <span class="revenue">₹${(trip.payment || 0).toLocaleString('en-IN')}</span>
                    <span class="profit ${profit >= 0 ? 'positive' : 'negative'}">
                        ₹${profit.toLocaleString('en-IN')}
                    </span>
                </div>
            </div>
        `;
    }).join('');

    recentTripsDiv.innerHTML = tripsHtml;
}