import {supabase} from '../utils/db.js';
export const getTotalTrips=async ()=>{
    const {count,error}=await supabase
    .from('trips')
    .select('*', {count: 'exact'});
    if(error)throw error;
    return count || 0;
}
export const endTrip=async (tripId,distance_km,rate_per_km)=>{
    const {data:trip,error:tripError}=await supabase
    .from('trips') 
    .select('vehicle_id')
    .eq('id',tripId)
    .eq('is_completed',false)
    .single();
    if(tripError){
        if(tripError.code==='PGRST116'){
            throw new Error('Trip not found or already completed');
        }  
    }
    const vehicleId=trip.vehicle_id;
    const tripCost=parseFloat(distance_km)*parseFloat(rate_per_km).toFixed(2);
     try{
        const {error:updateTripError}=await supabase
        .from('trips')
        .update({
            is_completed:true,
            trip_cost:tripCost,
            updated_at:new Date().toISOString()
        })
        .eq('id',tripId)
        .eq('is_completed',false);
        if(updateTripError)throw updateTripError;


        const {error:updateVehicleError}=await supabase
        .from('vehicles')
        .update({
            is_available:true
        })
        .eq('id',vehicleId);

        if(updateVehicleError){
            await supabase
            .from('trips')
            .update({
                is_completed:false,
                trip_cost:null})
            .eq('id',tripId);   

        throw updateVehicleError;
     }

     return{sucess:true,tripCost};
    }
     catch(err){
        throw err;
     }
    }