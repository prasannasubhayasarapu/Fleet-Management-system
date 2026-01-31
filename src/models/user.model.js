export const getUserCounts=async (supabase)=>{
    const {data,error}=await supabase
    .from('users')
    .select('role,count', {count: 'exact'})
    .eq('role','user')
    if(error)throw
    error;
    const totalUsers=data?.length || 0;
   
    const {data:ownersData,error:ownersError}=await supabase
        .from('users')
        .select('role,count', {count: 'exact'})
        .eq('role','owner');
    if(ownersError)throw ownersError;
   
    const totalOwners=ownersData?.length || 0;
    const{data:driversData,error:driversError}=await supabase
        .from('users')
        .select('role,count', {count: 'exact'})
        .eq('role','driver');
    if(driversError)throw driversError;
    const totalDrivers=driversData?.length || 0;
    return {totalUsers,totalOwners,totalDrivers};
}