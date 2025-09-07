// Script to verify Supabase configuration in HTML files
// Run this in Node.js to check if your files are properly configured

const fs = require('fs');
const path = require('path');

// Files to check
const filesToCheck = [
  'pages/student-registration.html',
  'pages/admin-dashboard.html'
];

// Placeholder values to look for
const placeholders = [
  'YOUR_ACTUAL_SUPABASE_URL',
  'YOUR_ACTUAL_SUPABASE_ANON_KEY'
];

// Check each file
filesToCheck.forEach(file => {
  const filePath = path.join(__dirname, file);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    
    console.log(`\nChecking ${file}:`);
    
    let hasPlaceholders = false;
    placeholders.forEach(placeholder => {
      if (content.includes(placeholder)) {
        console.log(`  ❌ Still contains placeholder: ${placeholder}`);
        hasPlaceholders = true;
      }
    });
    
    if (!hasPlaceholders) {
      console.log(`  ✅ No placeholders found - configuration appears to be updated`);
      
      // Check for actual Supabase URL pattern
      const urlMatch = content.match(/const\s+SUPABASE_URL\s*=\s*['"]https:\/\/[a-zA-Z0-9.-]+\.supabase\.co['"]/);
      const keyMatch = content.match(/const\s+SUPABASE_KEY\s*=\s*['"]eyJ[a-zA-Z0-9._-]+['"]/);
      
      if (urlMatch) {
        console.log(`  ✅ Found Supabase URL: ${urlMatch[0]}`);
      } else {
        console.log(`  ⚠️  Could not find properly formatted Supabase URL`);
      }
      
      if (keyMatch) {
        console.log(`  ✅ Found Supabase key: ${keyMatch[0].substring(0, 50)}...`);
      } else {
        console.log(`  ⚠️  Could not find properly formatted Supabase key`);
      }
    }
  } catch (error) {
    console.log(`  ❌ Error reading ${file}: ${error.message}`);
  }
});

console.log(`\nTo run this verification script:
1. Save this file as verify_supabase_config.js in your project root
2. Open terminal/command prompt
3. Navigate to your project directory
4. Run: node verify_supabase_config.js
`);