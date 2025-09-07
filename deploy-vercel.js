const { exec } = require('child_process');
const fs = require('fs');

// Function to run a command and return a promise
function runCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}

// Deployment function
async function deployToVercel() {
  try {
    console.log('Starting Vercel deployment...');
    
    // Check if we're in a git repository
    console.log('Checking git status...');
    await runCommand('git status');
    
    // Add all files to git
    console.log('Adding files to git...');
    await runCommand('git add .');
    
    // Commit changes
    console.log('Committing changes...');
    await runCommand('git commit -m "Deploy to Vercel"');
    
    // Deploy to Vercel
    console.log('Deploying to Vercel...');
    const { stdout } = await runCommand('vercel --prod --yes');
    
    console.log('Deployment output:');
    console.log(stdout);
    
    console.log('Deployment completed successfully!');
  } catch (error) {
    console.error('Deployment failed:', error.message);
  }
}

// Run deployment
deployToVercel();