# Troubleshooting Guide: Admin Panel Not Showing Registration Details

This guide will help you diagnose and fix the issue where the admin panel is not showing registration details.

> **Note**: The application now uses localStorage instead of Supabase, so many of the original Supabase-related issues no longer apply.

## Common Causes and Solutions

### 1. No Data in localStorage

**Problem**: Students have not been registered yet, so there's no data to display.

**Solution**:
1. Open [pages/student-registration.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/pages/student-registration.html) in your browser
2. Fill out and submit the registration form
3. Check if the data appears in the admin dashboard

### 2. Browser Console Errors

**Problem**: JavaScript errors preventing the application from working correctly.

**Solution**:
1. Open your browser's Developer Tools (F12)
2. Go to the Console tab
3. Look for error messages
4. Common errors and solutions:
   - localStorage errors: Check that your browser supports localStorage
   - JavaScript errors: Check for syntax errors in the code

### 3. Browser Privacy Settings

**Problem**: Browser settings blocking localStorage

**Solution**:
1. Check that your browser allows localStorage
2. Disable any privacy extensions that might block localStorage
3. Try using a different browser

## Debugging Steps

### Step 1: Check Browser Console

1. Open the admin dashboard in your browser
2. Press F12 to open Developer Tools
3. Go to the Console tab
4. Look for any error messages
5. Note any errors related to localStorage or JavaScript

### Step 2: Test localStorage Functionality

Use the [test_localstorage.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/test_localstorage.html) file to test localStorage:
1. Open [test_localstorage.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/test_localstorage.html) in your browser
2. Click "Add Test Student"
3. Click "View Students" to see if data is being stored

### Step 3: Check Data in localStorage

1. Open your browser's Developer Tools (F12)
2. Go to the Application/Storage tab
3. Look for localStorage
4. Check if there's a "students" entry
5. View the contents to see if student data is stored

### Step 4: Register a Student

1. Open the student registration page and submit a test registration
2. Check if the data appears in the admin panel
3. If not, check the browser console for errors

## Common Error Messages and Solutions

### "localStorage is not defined" or "localStorage is not available"
- **Cause**: Browser doesn't support localStorage or it's disabled
- **Solution**: Use a modern browser or enable localStorage in browser settings

### "Failed to read students from localStorage"
- **Cause**: Corrupted data in localStorage
- **Solution**: Clear localStorage data for this site and try again

### "Failed to save student data to localStorage"
- **Cause**: localStorage is full or write-protected
- **Solution**: Clear some localStorage data or check browser settings

## Additional Help

If you're still experiencing issues:

1. Use the [test_localstorage.html](file:///C:/Users/rajde/OneDrive/Desktop/E-vm/venv/For%20Ass%201/For%20Assignment%201/test_localstorage.html) file to verify localStorage functionality
2. Check the browser console for specific error messages
3. Make sure you're using a modern browser that supports localStorage

For further assistance, please share:
1. Any error messages from the browser console
2. Steps you've already tried
3. Browser and version information