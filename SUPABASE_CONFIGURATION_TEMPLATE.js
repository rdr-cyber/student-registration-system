// SUPABASE CONFIGURATION TEMPLATE
// 
// This file shows you exactly what lines need to be updated in your HTML files
// with your actual Supabase credentials.
//
// Steps:
// 1. Create a Supabase account and project at https://supabase.io
// 2. Get your Project URL and anon public key from your Supabase dashboard
// 3. Replace the placeholder values below with your actual credentials
// 4. Update the same lines in both:
//    - pages/student-registration.html
//    - pages/admin-dashboard.html

// YOUR ACTUAL SUPABASE CREDENTIALS SHOULD LOOK LIKE THIS:
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here';

// Example of what your credentials might look like:
// const SUPABASE_URL = 'https://abcdefghijklmnop.supabase.co';
// const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.abc123def456ghi789';

// Lines to update in pages/student-registration.html (around line 363-364):
/*
        const SUPABASE_URL = 'YOUR_ACTUAL_SUPABASE_URL'; // e.g., 'https://your-project.supabase.co'
        const SUPABASE_KEY = 'YOUR_ACTUAL_SUPABASE_ANON_KEY'; // e.g., 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
*/

// Lines to update in pages/admin-dashboard.html (around line 273-274):
/*
        const SUPABASE_URL = 'YOUR_ACTUAL_SUPABASE_URL'; // e.g., 'https://your-project.supabase.co'
        const SUPABASE_KEY = 'YOUR_ACTUAL_SUPABASE_ANON_KEY'; // e.g., 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
*/

// After updating, the lines should look like:
/*
        const SUPABASE_URL = 'https://abcdefghijklmnop.supabase.co';
        const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.abc123def456ghi789';
*/