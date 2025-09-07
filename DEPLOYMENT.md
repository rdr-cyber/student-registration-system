# Deployment Guide - Vercel

This guide will help you deploy the Student Registration System to Vercel.

## Prerequisites

1. A Vercel account (free at [vercel.com](https://vercel.com))
2. Git installed on your system
3. This project files on your local machine

## Deployment Steps

### Option 1: Deploy using Vercel CLI (Recommended)

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Navigate to your project directory:
   ```bash
   cd path/to/student-registration-system
   ```

3. Deploy to Vercel:
   ```bash
   vercel --prod
   ```

4. Follow the prompts:
   - Set up and deploy? `Y`
   - Which scope? (Select your Vercel account)
   - Link to existing project? `N`
   - What's your project's name? (Press Enter for default or enter a name)
   - In which directory is your code located? `./`
   - Want to override the settings? `N`

### Option 2: Deploy using GitHub

1. Create a new repository on GitHub
2. Push your code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) and sign in
4. Click "New Project"
5. Import your GitHub repository
6. Configure project settings:
   - Framework Preset: `Other`
   - Root Directory: `/`
   - Build and Output Settings: Leave as default
7. Click "Deploy"

## Access Your Application

After deployment, Vercel will provide you with a URL where your application is hosted. The Student Registration System will be accessible at that URL.

## How It Works

This is a client-side application that uses:
- HTML for structure
- CSS for styling
- JavaScript for functionality
- localStorage for data storage

No backend server is required as all data is stored in the browser's localStorage.

## Admin Access

To access the admin dashboard:
1. Navigate to `/pages/admin-login.html`
2. Login with:
   - Username: `mavericks`
   - Password: `1308`

## Notes

- Data is stored in the browser's localStorage and will persist between sessions
- Data is not shared between different browsers or devices
- This is suitable for educational purposes and demonstrations