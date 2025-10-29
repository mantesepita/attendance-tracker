// ============================================
// SUPABASE SERVICE - All API calls
// ============================================

// REPLACE WITH YOUR SUPABASE CREDENTIALS
const SUPABASE_URL = 'https://pcomfmdyaeivwtbtylsu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjb21mbWR5YWVpdnd0YnR5bHN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3MTg2MTgsImV4cCI6MjA3NzI5NDYxOH0._yKHfyVpN-nDHBEN4iMK1rIBgDeAow5zffRqcCR8WGE';

// POST - Add attendance record
export const addAttendance = async (attendanceData) => {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/attendance`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(attendanceData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to add attendance');
  }
  
  return response.json();
};

// GET - Retrieve all attendance records
export const getAttendance = async () => {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/attendance?select=*&order=date.desc,created_at.desc`, {
    method: 'GET',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch attendance');
  }
  
  return response.json();
};

// DELETE - Remove attendance record
export const deleteAttendance = async (id) => {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/attendance?id=eq.${id}`, {
    method: 'DELETE',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete attendance');
  }
};