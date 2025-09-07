# Supabase Integration Setup Guide

This guide will help you set up Supabase integration for the Student Registration System.

## Prerequisites

1. A Supabase account (free tier available at [supabase.io](https://supabase.io))
2. This project files downloaded locally

## Step 1: Create a Supabase Project

1. Go to [https://supabase.io](https://supabase.io) and sign up or log in
2. Click "New Project"
3. Enter a name for your project (e.g., "student-registration-system")
4. Set a database password (make sure to remember this)
5. Select a region closest to you
6. Click "Create New Project"

## Step 2: Get Your Supabase Credentials

1. Once your project is created, go to the project dashboard
2. Click on "Project Settings" (gear icon in the left sidebar)
3. Go to the "API" tab
4. Copy the following information:
   - Project URL (starts with https://)
   - anon public key (under Project API keys)

## Step 3: Update Your Application Files

Replace the placeholder credentials in the following files:

### JavaScript Files (app.js and dashboard.js)

In both [app.js](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/app.js) and [dashboard.js](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/dashboard.js), find:

```javascript
const SUPABASE_URL = 'YOUR_ACTUAL_SUPABASE_URL';
const SUPABASE_KEY = 'YOUR_ACTUAL_SUPABASE_ANON_KEY';
```

Replace with your actual credentials:

```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_KEY = 'your-anon-public-key-here';
```

### HTML Files (pages/student-registration.html and pages/admin-dashboard.html)

In both [pages/student-registration.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/student-registration.html) and [pages/admin-dashboard.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/admin-dashboard.html), find:

```javascript
const SUPABASE_URL = 'YOUR_ACTUAL_SUPABASE_URL';
const SUPABASE_KEY = 'YOUR_ACTUAL_SUPABASE_ANON_KEY';
```

Replace with your actual credentials:

```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_KEY = 'your-anon-public-key-here';
```

## Step 4: Create the Database Schema

1. In your Supabase dashboard, go to "Table Editor" in the left sidebar
2. Click "New Table" or use the SQL Editor
3. Run the SQL schema from [SUPABASE_SCHEMA.sql](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/SUPABASE_SCHEMA.sql) file:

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

## Step 5: Set Up Row Level Security (Optional but Recommended)

For production use, you should set up Row Level Security to protect your data:

1. In the Supabase SQL Editor, run:

```sql
-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access for all (for dashboard)
CREATE POLICY "Allow read access for dashboard" ON students
FOR SELECT USING (true);

-- Create policy to allow insert access for registration
CREATE POLICY "Allow insert access for registration" ON students
FOR INSERT WITH CHECK (true);
```

## Step 6: Test the Integration

1. Start your local server:
   ```bash
   python -m http.server 8000
   ```
2. Open your browser and navigate to `http://localhost:8000`
3. Try registering a new student
4. Log in to the admin dashboard to view the registered students

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure your Supabase project URL matches exactly
2. **Authentication Errors**: Check that your anon key is correct
3. **Database Connection Errors**: Verify your project is fully initialized (this can take a few minutes after creation)

### Checking for Errors

1. Open browser developer tools (F12)
2. Check the Console tab for JavaScript errors
3. Check the Network tab to see if requests to Supabase are successful

### Verifying Data Storage

1. In your Supabase dashboard, go to "Table Editor"
2. Select the "students" table
3. You should see the registered students appear here

## Security Considerations

For production use, consider these security improvements:

1. **Password Hashing**: Implement proper password hashing instead of storing plain text passwords
2. **Supabase Auth**: Use Supabase Authentication for user login instead of the simple admin login
3. **Row Level Security**: Implement more restrictive RLS policies
4. **API Key Management**: Use service keys for server-side operations and rotate keys regularly

## Next Steps

1. Implement proper authentication using Supabase Auth
2. Add form validation and error handling
3. Implement password hashing
4. Add search and filter functionality to the dashboard
5. Add pagination for large datasets