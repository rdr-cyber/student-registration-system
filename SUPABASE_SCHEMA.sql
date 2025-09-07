-- Database Schema for Student Registration System
-- This schema is for reference only as the application now uses localStorage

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

-- Note: For production use, consider these security improvements:
-- 1. Do not store passwords in plain text. Use Supabase Auth or implement proper password hashing
-- 2. Add updated_at column for tracking modifications
-- 3. Add constraints for data validation (e.g., age > 0, email format validation)
-- 4. Consider separating sensitive data from public data

-- Create indexes for better query performance
CREATE INDEX idx_students_email ON students(email);
CREATE INDEX idx_students_branch ON students(gnit_branch);
CREATE INDEX idx_students_course ON students(course);
CREATE INDEX idx_students_created_at ON students(created_at);

-- Insert sample data for testing
-- Note: These are sample records for testing purposes only
INSERT INTO students (full_name, age, email, password, gender, gnit_branch, course, created_at) VALUES
('John Smith', 20, 'john.smith@example.com', 'password123', 'Male', 'GNIT-K', 'BE_CSE', '2025-09-01 10:30:00'),
('Emma Johnson', 19, 'emma.j@example.com', 'password123', 'Female', 'GNITC', 'BE_AI_ML', '2025-09-02 14:15:00'),
('Michael Brown', 21, 'michael.b@example.com', 'password123', 'Male', 'GNIT', 'BE_ECE', '2025-09-03 09:45:00'),
('Sarah Davis', 20, 'sarah.d@example.com', 'password123', 'Female', 'GNIT-Dalewal', 'BSc_Data_Science', '2025-09-04 16:20:00'),
('Robert Wilson', 22, 'robert.w@example.com', 'password123', 'Male', 'GNIT-K', 'MTech_CSE', '2025-09-05 11:10:00');

-- Create a view for admin dashboard statistics
CREATE VIEW student_statistics AS
SELECT 
  COUNT(*) as total_students,
  COUNT(DISTINCT gnit_branch) as total_branches,
  COUNT(CASE WHEN created_at >= NOW() - INTERVAL '7 days' THEN 1 END) as recent_registrations
FROM students;