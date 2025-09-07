# Step-by-Step Supabase Setup Guide

## Step 1: Create a Supabase Account

1. Go to [https://supabase.io](https://supabase.io)
2. Click "Start your project" or "Sign up"
3. Sign up with your preferred method (GitHub, Google, or email)
4. Check your email for verification and click the confirmation link

## Step 2: Create a New Project

1. After logging in, click "New Project"
2. Enter a name for your project (e.g., "student-registration")
3. Set a secure database password (save this somewhere safe)
4. Select a region closest to you
5. Click "Create New Project"
6. Wait for the project to be created (this may take a few minutes)

## Step 3: Get Your Supabase Credentials

1. Once your project is ready, you'll be taken to the project dashboard
2. In the left sidebar, click on "Project Settings" (gear icon)
3. Click on the "API" tab
4. Copy the following information:
   - Project URL (starts with https://)
   - anon public key (under Project API keys)

Example of what you'll see:
```
Project URL: https://abcdefghijklmnop.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.abc123def456ghi789
```

## Step 4: Update Your Local Files

1. Open the following files in a text editor:
   - `pages/student-registration.html`
   - `pages/admin-dashboard.html`

2. In each file, find these lines (around line 363-364):
```javascript
const SUPABASE_URL = 'YOUR_ACTUAL_SUPABASE_URL'; // e.g., 'https://your-project.supabase.co'
const SUPABASE_KEY = 'YOUR_ACTUAL_SUPABASE_ANON_KEY'; // e.g., 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
```

3. Replace them with your actual credentials:
```javascript
const SUPABASE_URL = 'https://abcdefghijklmnop.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.abc123def456ghi789';
```

## Step 5: Create the Database Schema

1. In your Supabase dashboard, click on "SQL Editor" in the left sidebar
2. Click "New Query"
3. Copy and paste the content from `SUPABASE_SCHEMA.sql`:
```sql
-- Create students table
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  age INTEGER NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  gender VARCHAR(10) NOT NULL,
  gnit_branch VARCHAR(100) NOT NULL,
  course VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_students_email ON students(email);
CREATE INDEX idx_students_branch ON students(gnit_branch);
CREATE INDEX idx_students_course ON students(course);
CREATE INDEX idx_students_created_at ON students(created_at);
```

4. Click "Run" to execute the query

## Step 6: Test the Integration

1. Start your local server:
   ```bash
   cd "c:\Users\rajde\OneDrive\Desktop\E-vm\venv\For Ass 1\For Assignment 1"
   python -m http.server 8000
   ```

2. Open your browser and navigate to `http://localhost:8000`

3. Click on "Student Registration" and fill out the form

4. After submitting, go to the Admin Login page and log in with:
   - Username: `mavericks`
   - Password: `1308`

5. You should now see the registered student in the admin dashboard

## Troubleshooting

If you encounter issues:

1. Check your browser's console (F12) for error messages
2. Verify your Supabase credentials are correct
3. Make sure you've run the database schema
4. Use the `debug-admin-dashboard.html` file to test your connection
5. Refer to `TROUBLESHOOTING.md` for detailed solutions

## Security Note

For production use:
- Do not store passwords in plain text
- Implement proper authentication
- Use environment variables for credentials
- Set up Row Level Security in Supabase