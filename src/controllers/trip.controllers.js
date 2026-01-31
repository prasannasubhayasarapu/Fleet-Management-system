import { endTrip } from "../models/trip.model";     
export const endTripController = async (req, res) => {
    try{
        const { tripId } = req.params;
        const { distance_km, rate_per_km } = req.body;
        if(typeof distance_km !== 'number' ||distance_km <= 0){
            return res.status(400).json({ error: 'Invalid distance_km value' });
        }
        if(typeof rate_per_km !== 'number' ||rate_per_km <= 0){
            return res.status(400).json({ error: 'Invalid rate_per_km value' });
        }
        const result = await endTrip(tripId, distance_km, rate_per_km);
        res.status(200).json({ message: 'Trip ended successfully', tripCost: result.tripCost });
    } catch (error) {
       console.error("Error ending trip:", error);
       if(error.message.includes("trip already completed")|| error.code==='PGRST116') {
            return res.status(400).json({ error: 'Trip already completed' });
        }
        res.status(500).json({ error: error.message });
    }
}