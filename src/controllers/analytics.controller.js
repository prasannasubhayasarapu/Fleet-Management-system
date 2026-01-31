import { getUserCounts } from "../models/user.model";
import { getTotalVehicles } from "../models/vehicle.model";
import { getTotalTrips } from "../models/trip.model.js";
import { supabase } from "../utils/db.js";

export const getAnalytics = async (req, res) => {
    try {
        const [totalUsers,totalOwners,totalDrivers] = await getUserCounts(supabase);
        const totalVehicles = await getTotalVehicles(supabase);
        const totalTrips = await getTotalTrips();

        res.status(200).json({
            total_customers: totalUsers,
            total_owners: totalOwners,
            total_drivers: totalDrivers,
            total_vehicles: totalVehicles,
            total_trips: totalTrips
        });
    } catch (error) {
        console.error("Error fetching analytics:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}