# Student Registration System

This is a modern student registration system with UI/UX improvements for data storage using localStorage. The system includes a registration form and a dashboard to view all registered students.

> **Note**: This application uses localStorage for data storage, making it perfect for college assignments without requiring external services.

## Features

- Modern, responsive UI/UX design with GNIT college-related animations
- Student registration form with validation
- Admin login system
- Dashboard to view all student registrations
- localStorage integration for data storage
- Search functionality
- Statistics display

## Setup Instructions

### 1. Running the Application

1. Start the local server:
   ```bash
   python -m http.server 8000
   ```
2. Open your browser and navigate to `http://localhost:8000`

> **Note**: No external services or accounts are required. The application uses localStorage for data storage.

### 2. Testing localStorage

You can test localStorage functionality using the [test_localstorage.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/test_localstorage.html) file included in the project.

## File Structure

- [index.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/index.html) - Homepage with role selection
- [pages/student-registration.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/student-registration.html) - Student registration form
- [pages/thank-you.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/thank-you.html) - Thank you page with animations
- [pages/admin-login.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/admin-login.html) - Admin login page
- [pages/admin-dashboard.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/admin-dashboard.html) - Admin dashboard to view registered students
- [styles.css](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/styles.css) - All styling
- [SUPABASE_SCHEMA.sql](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/SUPABASE_SCHEMA.sql) - Database schema
- [logo.jpg](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/logo.jpg) - Institution logo
- [background.jpg](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/background.jpg) - Background image

## Dependencies

None - Uses built-in browser localStorage functionality.

## Dashboard

The dashboard ([pages/admin-dashboard.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/admin-dashboard.html)) allows you to view all registered students. To use it:

1. Open [pages/admin-login.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/admin-login.html) in your browser
2. Login with username: `mavericks` and password: `1308`
3. View all student registrations in the dashboard

> **Note**: Student data is stored in your browser's localStorage and will persist between sessions.

## GNIT College Related Animations

The application includes several GNIT college-related animations:
- Bouncing icons on the thank you page
- Pulsing buttons and badges
- Floating background elements
- Slide-in animations for content
- Confetti effect on successful registration

These animations enhance the user experience and create a more engaging interface for GNIT students and administrators.