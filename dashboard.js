// Dashboard JavaScript for fetching and displaying student registration data from localStorage

// Get students from localStorage
function getStudentsFromLocalStorage() {
    try {
        const students = JSON.parse(localStorage.getItem('students') || '[]');
        console.log('Dashboard: Retrieved students from localStorage:', students);
        return students;
    } catch (error) {
        console.error('Dashboard: Error reading students from localStorage:', error);
        return [];
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard: DOM loaded, initializing dashboard');
    // Load student data when page loads
    loadStudentData();
    
    // Set up refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        console.log('Dashboard: Found refresh button, adding event listener');
        refreshBtn.addEventListener('click', loadStudentData);
    } else {
        console.log('Dashboard: Refresh button not found');
    }
});

// Function to fetch and display student data
function loadStudentData() {
    console.log('Dashboard: Loading student data');
    const dataContainer = document.getElementById('dataContainer');
    
    try {
        // Show loading message
        dataContainer.innerHTML = '<div class="loading">Loading student data from localStorage...</div>';
        
        // Fetch data from localStorage
        const data = getStudentsFromLocalStorage();
        console.log('Dashboard: Fetched data from localStorage:', data);
        
        // Display data
        displayStudentData(data);
    } catch (error) {
        console.error('Dashboard: Error fetching student data:', error);
        dataContainer.innerHTML = `
            <div class="error">
                Error loading student data from localStorage: ${error.message}
                <br><br>
                Please make sure your browser supports localStorage.
            </div>
        `;
    }
}

// Function to display student data in a table
function displayStudentData(students) {
    console.log('Dashboard: Displaying student data:', students);
    const dataContainer = document.getElementById('dataContainer');
    
    if (!students || students.length === 0) {
        dataContainer.innerHTML = '<div class="no-data">No student registrations found.</div>';
        console.log('Dashboard: No students found to display');
        return;
    }
    
    // Create table HTML
    let tableHTML = `
        <table class="students-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Branch</th>
                    <th>Course</th>
                    <th>Registration Date</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    // Add student data rows
    students.forEach(student => {
        // Handle date formatting
        let registrationDate = 'N/A';
        if (student.created_at) {
            try {
                registrationDate = new Date(student.created_at).toLocaleDateString();
            } catch (e) {
                registrationDate = student.created_at;
            }
        }
        
        tableHTML += `
            <tr>
                <td>${student.id || 'N/A'}</td>
                <td>${student.full_name || 'N/A'}</td>
                <td>${student.age || 'N/A'}</td>
                <td>${student.email || 'N/A'}</td>
                <td>${student.gender || 'N/A'}</td>
                <td>${student.gnit_branch || 'N/A'}</td>
                <td>${student.course || 'N/A'}</td>
                <td>${registrationDate}</td>
            </tr>
        `;
    });
    
    tableHTML += `
            </tbody>
        </table>
    `;
    
    // Display the table
    dataContainer.innerHTML = tableHTML;
    console.log('Dashboard: Student data displayed successfully');
}