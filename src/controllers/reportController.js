const supabase = require('../config/db');
const { sendSuccess } = require('../utils/responseHandler');

const getSystemReports = async (req, res, next) => {
  try {
    // 1. Get high-level counts using Supabase's 'head' feature for speed
    const { count: userCount } = await supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'USER');
    const { count: organizerCount } = await supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'ORGANIZER');
    const { count: eventCount } = await supabase.from('events').select('*', { count: 'exact', head: true });
    const { count: regCount } = await supabase.from('registrations').select('*', { count: 'exact', head: true });

    // 2. Get event-specific performance (Join events with their registrations)
    const { data: eventData, error } = await supabase
      .from('events')
      .select(`
        id, 
        title, 
        max_participants,
        registrations ( id, status )
      `);

    if (error) throw error;

    // 3. Format the data to calculate percentages
    const eventPerformance = eventData.map(event => {
      const totalRegs = event.registrations ? event.registrations.length : 0;
      const attended = event.registrations ? event.registrations.filter(r => r.status === 'Attended').length : 0;
      
      return {
        id: event.id,
        title: event.title,
        capacity: event.max_participants,
        registered: totalRegs,
        attended: attended,
        fillRate: event.max_participants > 0 ? Math.round((totalRegs / event.max_participants) * 100) : 0
      };
    });

    sendSuccess(res, {
      overview: { 
        users: userCount || 0, 
        organizers: organizerCount || 0, 
        events: eventCount || 0, 
        totalTickets: regCount || 0 
      },
      eventPerformance
    }, 200);

  } catch (error) {
    next(error);
  }
};
module.exports = { getSystemReports };