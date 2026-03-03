document.getElementById('careerForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;

    // Utility function for displaying errors
    const showError = (id, message) => {
        document.getElementById(id).textContent = message;
        isValid = false;
    };

    // Utility function for clearing errors
    const clearError = (id) => {
        document.getElementById(id).textContent = "";
    };

    // Student Name Validation
    const studentName = document.getElementById('studentName').value.trim();
    if (!/^[A-Za-z\s]{3,50}$/.test(studentName)) {
        showError('studentNameError', "Student Name must contain only letters and spaces (3-50 characters).");
    } else {
        clearError('studentNameError');
    }

    // Age Validation
    const age = document.getElementById('age').value.trim();
    if (isNaN(age) || age < 15 || age > 99) {
        showError('ageError', "Age must be between 15 and 99.");
    } else {
        clearError('ageError');
    }

    // Email Validation
    const email = document.getElementById('email').value.trim();
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/.test(email)) {
        showError('emailError', "Enter a valid email address.");
    } else {
        clearError('emailError');
    }

    // Phone Number Validation
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    if (!/^[0-9]{10}$/.test(phoneNumber)) {
        showError('phoneNumberError', "Phone Number must be exactly 10 digits.");
    } else {
        clearError('phoneNumberError');
    }

    // SSC Percentage Validation
    const sscPercentage = document.getElementById('sscPercentage').value.trim();
    if (isNaN(sscPercentage) || sscPercentage < 0 || sscPercentage > 100) {
        showError('sscPercentageError', "SSC Percentage must be a number between 0 and 100.");
    } else {
        clearError('sscPercentageError');
    }

    // CGPA Validation
    const currentCGPA = document.getElementById('currentCGPA').value.trim();
    if (isNaN(currentCGPA) || currentCGPA < 0 || currentCGPA > 10) {
        showError('currentCGPAError', "Current CGPA must be between 0 and 10.");
    } else {
        clearError('currentCGPAError');
    }

    // Certifications Validation
    const certifications = document.getElementById('certifications').value.trim();
    if (certifications === "") {
        showError('certificationsError', "Please enter at least one certification.");
    } else {
        clearError('certificationsError');
    }

    // Resume Validation
    const resumeInput = document.getElementById('resume');
    if (resumeInput.files.length === 0) {
        showError('resumeError', "Resume is required.");
    } else {
        const file = resumeInput.files[0];
        const allowedExtensions = /\.(pdf|doc|docx)$/i;
        if (!allowedExtensions.test(file.name)) {
            showError('resumeError', "Invalid file type. Only PDF, DOC, and DOCX files are allowed.");
        } else if (file.size > 10 * 1024 * 1024) {
            showError('resumeError', "File size must be under 10MB.");
        } else {
            clearError('resumeError');
        }
    }

    // Ensure checkboxes are checked for required fields
    const technicalSkills = document.querySelectorAll('input[name="technicalSkills[]"]:checked').length;
    if (technicalSkills === 0) {
        showError('technicalSkillsError', "Please select at least one Technical Skill.");
    } else {
        clearError('technicalSkillsError');
    }

    // Final Submission Control
    if (isValid) {
        alert("✅ Form submitted successfully!");
        document.getElementById('careerForm').submit();
    }
});
