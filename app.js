// localStorage Integration for Student Signup Form
// This file handles form submission and localStorage data storage

// Generate unique ID for students
function generateId() {
    return 'student_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
}

// Get students from localStorage
function getStudentsFromLocalStorage() {
    try {
        const students = JSON.parse(localStorage.getItem('students') || '[]');
        console.log('Retrieved students from localStorage:', students);
        return students;
    } catch (error) {
        console.error('Error reading students from localStorage:', error);
        return [];
    }
}

// Save students to localStorage
function saveStudentsToLocalStorage(students) {
    try {
        console.log('Saving students to localStorage:', students);
        localStorage.setItem('students', JSON.stringify(students));
        console.log('Students saved successfully to localStorage');
        return true;
    } catch (error) {
        console.error('Error saving students to localStorage:', error);
        return false;
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing form handler');
    const form = document.getElementById('studentSignupForm');
    
    if (form) {
        console.log('Found student signup form, adding event listener');
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('Form submitted, preventing default behavior');
            
            // Get form data
            const formData = new FormData(form);
            console.log('Form data keys:', Array.from(formData.keys()));
            
            // Log all form data values
            for (let [key, value] of formData.entries()) {
                console.log('Form field:', key, '=', value);
            }
            
            const studentData = {
                full_name: formData.get('name'),
                age: parseInt(formData.get('Age')),
                email: formData.get('email'),
                password: formData.get('password'),
                gender: formData.get('gender'),
                gnit_branch: formData.get('branch'), // Changed from getSelectedBranch() to formData.get('branch')
                course: getSelectedCourse(),
                created_at: new Date()
            };
            
            console.log('Form data collected:', studentData);
            
            try {
                // Generate student ID
                const studentId = generateId();
                console.log('Generated student ID:', studentId);
                
                // Add ID and timestamp to student data
                const studentDataWithId = {
                    id: studentId,
                    ...studentData,
                    created_at: new Date().toISOString()
                };
                
                // Get existing students from localStorage
                let students = getStudentsFromLocalStorage();
                
                // Add new student
                students.push(studentDataWithId);
                console.log('Added new student to array');
                
                // Save to localStorage
                if (saveStudentsToLocalStorage(students)) {
                    console.log('Student data saved successfully to localStorage');
                    // Show thank you message
                    if (typeof showThankYouMessage === 'function') {
                        console.log('Calling showThankYouMessage function');
                        showThankYouMessage();
                    } else {
                        console.log('showThankYouMessage function not found, redirecting to index.html');
                        // Fallback to redirect
                        window.location.href = '../index.html';
                    }
                } else {
                    throw new Error('Failed to save student data to localStorage');
                }
            } catch (error) {
                console.error('Error saving student data:', error);
                alert('Error saving data: ' + error.message + '. Please try again.');
            }
        });
    } else {
        console.log('Student signup form not found');
    }
});

// Helper function to get selected branch
function getSelectedBranch() {
    const select = document.querySelector('select[name="branch"]'); // More specific selector
    const value = select ? select.value : '';
    console.log('Selected branch:', value);
    return value;
}

// Helper function to get selected course
function getSelectedCourse() {
    const courseRadios = document.querySelectorAll('input[name="course"]');
    for (const radio of courseRadios) {
        if (radio.checked) {
            const value = radio.value;
            console.log('Selected course:', value);
            return value;
        }
    }
    console.log('No course selected');
    return '';
}

// Function to get students from localStorage
function getStudents() {
    try {
        return JSON.parse(localStorage.getItem('students') || '[]');
    } catch (error) {
        console.error('Error reading students from localStorage:', error);
        return [];
    }
}

// Function to save students to localStorage
function saveStudents(students) {
    try {
        localStorage.setItem('students', JSON.stringify(students));
        return true;
    } catch (error) {
        console.error('Error saving students to localStorage:', error);
        return false;
    }
}