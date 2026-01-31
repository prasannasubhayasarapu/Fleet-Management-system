export const getTotalVehicles=async (supabase)=>{
    const {count,error}=await supabase
    .from('vehicles')
    .select('*', {count: 'exact'});
    if(error)throw error;
    return count || 0;
}