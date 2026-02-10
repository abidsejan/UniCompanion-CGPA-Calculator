document.addEventListener('DOMContentLoaded', function() {
    // University grading policies with logo URLs
    const gradingPolicies = {
        aiub: {
            name: "American International University Bangladesh",
            logo: "https://upload.wikimedia.org/wikipedia/en/8/8c/American_International_University-Bangladesh_Monogram.svg",
            grades: [
                { range: "90-100", letter: "A+", point: 4.00 },
                { range: "85 - < 90", letter: "A", point: 3.75 },
                { range: "80 - < 85", letter: "B+", point: 3.50 },
                { range: "75 - < 80", letter: "B", point: 3.25 },
                { range: "70 - < 75", letter: "C+", point: 3.00 },
                { range: "65 - < 70", letter: "C", point: 2.75 },
                { range: "60 - < 65", letter: "D+", point: 2.50 },
                { range: "50 - < 60", letter: "D", point: 2.25 },
                { range: "< 50", letter: "F", point: 0.00 }
            ]
        },
        brac: {
            name: "BRAC University",
            logo: "https://upload.wikimedia.org/wikipedia/en/4/40/BRAC_University_monogram.svg",
            grades: [
                { range: "97 - 100", letter: "A+", point: 4.0 },
                { range: "90 - < 97", letter: "A", point: 4.0 },
                { range: "85 - < 90", letter: "A-", point: 3.7 },
                { range: "80 - < 85", letter: "B+", point: 3.3 },
                { range: "75 - < 80", letter: "B", point: 3.0 },
                { range: "70 - < 75", letter: "B-", point: 2.7 },
                { range: "65 - < 70", letter: "C+", point: 2.3 },
                { range: "60 - < 65", letter: "C", point: 2.0 },
                { range: "57 - < 60", letter: "C-", point: 1.7 },
                { range: "55 - < 57", letter: "D+", point: 1.3 },
                { range: "52 - < 55", letter: "D", point: 1.0 },
                { range: "50 - < 52", letter: "D-", point: 0.7 },
                { range: "< 50", letter: "F", point: 0.0 }
            ]
        },
        nsu: {
            name: "North South University",
            logo: "https://upload.wikimedia.org/wikipedia/en/e/e0/North_South_University_Monogram.svg",
            grades: [
                { range: "93 and above", letter: "A", point: 4.0 },
                { range: "90 - 92", letter: "A-", point: 3.7 },
                { range: "87 - 89", letter: "B+", point: 3.3 },
                { range: "83 - 86", letter: "B", point: 3.0 },
                { range: "80 - 82", letter: "B-", point: 2.7 },
                { range: "77 - 79", letter: "C+", point: 2.3 },
                { range: "73 - 76", letter: "C", point: 2.0 },
                { range: "70 - 72", letter: "C-", point: 1.7 },
                { range: "67 - 69", letter: "D+", point: 1.3 },
                { range: "60 - 66", letter: "D", point: 1.0 },
                { range: "Below 60", letter: "F", point: 0.0 }
            ]
        },
        iub: {
            name: "Independent University Bangladesh",
            logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/%E0%A6%87%E0%A6%A8%E0%A7%8D%E0%A6%A1%E0%A6%BF%E0%A6%AA%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%A1%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F_%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A6%AF%E0%A6%BC%2C_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6_%E0%A6%B2%E0%A7%8B%E0%A6%97%E0%A7%8B.svg",
            grades: [
                { range: "90% and above", letter: "A", point: 4.00 },
                { range: "85% to less than 90%", letter: "A-", point: 3.70 },
                { range: "80% to less than 85%", letter: "B+", point: 3.30 },
                { range: "75% to less than 80%", letter: "B", point: 3.00 },
                { range: "70% to less than 75%", letter: "B-", point: 2.70 },
                { range: "65% to less than 70%", letter: "C+", point: 2.30 },
                { range: "60% to less than 65%", letter: "C", point: 2.00 },
                { range: "55% to less than 60%", letter: "C-", point: 1.70 },
                { range: "50% to less than 55%", letter: "D+", point: 1.30 },
                { range: "45% to less than 50%", letter: "D", point: 1.00 },
                { range: "Less than 45%", letter: "F", point: 0.00 }
            ]
        },
        ewu: {
            name: "East West University",
            logo: "https://upload.wikimedia.org/wikipedia/commons/1/16/East-west-university-LogoSVG.svg",
            grades: [
                { range: "80% and above", letter: "A+", point: 4.00 },
                { range: "75% to less than 80%", letter: "A", point: 3.75 },
                { range: "70% to less than 75%", letter: "A-", point: 3.50 },
                { range: "65% to less than 70%", letter: "B+", point: 3.25 },
                { range: "60% to less than 65%", letter: "B", point: 3.00 },
                { range: "55% to less than 60%", letter: "B-", point: 2.75 },
                { range: "50% to less than 55%", letter: "C+", point: 2.50 },
                { range: "45% to less than 50%", letter: "C", point: 2.25 },
                { range: "40% to less than 45%", letter: "D", point: 2.00 },
                { range: "Less than 40%", letter: "F", point: 0.00 }
            ]
        },
        aust: {
            name: "Ahsanullah University of Science and Technology",
            logo: "https://upload.wikimedia.org/wikipedia/en/a/ac/Ahsanullah_University_of_Science_and_Technology_Logo.svg",
            grades: [
                { range: "80% or above", letter: "A+", point: 4.00 },
                { range: "75% to less than 80%", letter: "A", point: 3.75 },
                { range: "70% to less than 75%", letter: "A-", point: 3.50 },
                { range: "65% to less than 70%", letter: "B+", point: 3.25 },
                { range: "60% to less than 65%", letter: "B", point: 3.00 },
                { range: "55% to less than 60%", letter: "B-", point: 2.75 },
                { range: "50% to less than 55%", letter: "C+", point: 2.50 },
                { range: "45% to less than 50%", letter: "C", point: 2.25 },
                { range: "40% to less than 45%", letter: "D", point: 2.00 },
                { range: "Less than 40%", letter: "F", point: 0.00 }
            ]
        },
        diu: {
            name: "Daffodil International University",
            logo: "https://upload.wikimedia.org/wikipedia/en/e/e8/Daffodil_International_University_Monogram.svg",
            grades: [
                { range: "80% and above", letter: "A+", point: 4.00 },
                { range: "75% to less than 80%", letter: "A", point: 3.75 },
                { range: "70% to less than 75%", letter: "A-", point: 3.50 },
                { range: "65% to less than 70%", letter: "B+", point: 3.25 },
                { range: "60% to less than 65%", letter: "B", point: 3.00 },
                { range: "55% to less than 60%", letter: "B-", point: 2.75 },
                { range: "50% to less than 55%", letter: "C+", point: 2.50 },
                { range: "45% to less than 50%", letter: "C", point: 2.25 },
                { range: "40% to less than 45%", letter: "D", point: 2.00 },
                { range: "Less than 40%", letter: "F", point: 0.00 }
            ]
        }
    };

    // DOM elements
    const universityNameElement = document.getElementById('university-name');
    const universityLogoElement = document.getElementById('university-logo');
    const coursesContainer = document.getElementById('courses-container');
    const retakeContainer = document.getElementById('retake-container');
    const addCourseBtn = document.getElementById('add-course-btn');
    const addRetakeBtn = document.getElementById('add-retake-btn');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const gradingTable = document.getElementById('grading-table');
    const semesterGpaElement = document.getElementById('semester-gpa');
    const totalCreditsElement = document.getElementById('total-credits');
    const cumulativeCgpaElement = document.getElementById('cumulative-cgpa');

    let selectedUniversity = localStorage.getItem('selectedUniversity');
    let courseCount = 0;
    let retakeCount = 0;

    // Initialize calculator if university is selected
    if (selectedUniversity) {
        initializeCalculator();
    } else {
        // Redirect to university selection if no university is selected
        window.location.href = 'index.html';
    }

    // Initialize calculator based on selected university
    function initializeCalculator() {
        const policy = gradingPolicies[selectedUniversity];
        universityNameElement.textContent = policy.name;
        
        // Set university logo with animation
        universityLogoElement.src = policy.logo;
        universityLogoElement.alt = `${policy.name} Logo`;
        universityLogoElement.classList.add('logo-loading');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            universityLogoElement.classList.remove('logo-loading');
        }, 1000);
        
        updateGradingTable();
        resetCalculator();
        
        // Add initial course row
        addCourseRow();
    }

    // Update grading table based on selected university
    function updateGradingTable() {
        const policy = gradingPolicies[selectedUniversity];
        let tableHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Numerical Range</th>
                        <th>Letter Grade</th>
                        <th>Grade Point</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        policy.grades.forEach(grade => {
            tableHTML += `
                <tr>
                    <td>${grade.range}</td>
                    <td>${grade.letter}</td>
                    <td>${grade.point.toFixed(2)}</td>
                </tr>
            `;
        });
        
        tableHTML += `
                </tbody>
            </table>
        `;
        
        gradingTable.innerHTML = tableHTML;
    }

    // Add course row
    function addCourseRow() {
        courseCount++;
        const courseRow = document.createElement('div');
        courseRow.className = 'course-row';
        courseRow.id = `course-${courseCount}`;
        
        const policy = gradingPolicies[selectedUniversity];
        let gradeOptions = '';
        
        policy.grades.forEach(grade => {
            gradeOptions += `<option value="${grade.point}">${grade.letter}</option>`;
        });
        
        courseRow.innerHTML = `
            <input type="text" placeholder="Course Name (e.g., CSE101)" class="course-name">
            <select class="course-grade">
                <option value="">Select Grade</option>
                ${gradeOptions}
            </select>
            <input type="number" placeholder="Credits" min="0.5" max="6" step="0.5" class="course-credits">
            <button class="btn btn-danger btn-sm remove-course-btn" data-id="course-${courseCount}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        coursesContainer.appendChild(courseRow);
        
        // Add event listener to remove button
        courseRow.querySelector('.remove-course-btn').addEventListener('click', function() {
            document.getElementById(this.dataset.id).remove();
        });
    }

    // Add retake course row
    function addRetakeRow() {
        retakeCount++;
        const retakeRow = document.createElement('div');
        retakeRow.className = 'retake-row';
        retakeRow.id = `retake-${retakeCount}`;
        
        const policy = gradingPolicies[selectedUniversity];
        let gradeOptions = '';
        
        policy.grades.forEach(grade => {
            gradeOptions += `<option value="${grade.point}">${grade.letter}</option>`;
        });
        
        retakeRow.innerHTML = `
            <input type="text" placeholder="Course Name" class="retake-name">
            <select class="retake-old-grade">
                <option value="">Old Grade</option>
                ${gradeOptions}
            </select>
            <select class="retake-new-grade">
                <option value="">New Grade</option>
                ${gradeOptions}
            </select>
            <input type="number" placeholder="Credits" min="0.5" max="6" step="0.5" class="retake-credits">
            <button class="btn btn-danger btn-sm remove-retake-btn" data-id="retake-${retakeCount}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        retakeContainer.appendChild(retakeRow);
        
        // Add event listener to remove button
        retakeRow.querySelector('.remove-retake-btn').addEventListener('click', function() {
            document.getElementById(this.dataset.id).remove();
        });
    }

    // Calculate GPA and CGPA
    function calculateGPA() {
        const currentCGPA = parseFloat(document.getElementById('current-cgpa').value) || 0;
        const creditsCompleted = parseFloat(document.getElementById('credits-completed').value) || 0;
        
        // Calculate new semester GPA
        let totalGradePoints = 0;
        let totalCredits = 0;
        
        // Process new courses
        const courseRows = document.querySelectorAll('.course-row');
        courseRows.forEach(row => {
            const grade = parseFloat(row.querySelector('.course-grade').value) || 0;
            const credits = parseFloat(row.querySelector('.course-credits').value) || 0;
            
            totalGradePoints += grade * credits;
            totalCredits += credits;
        });
        
        // Process retake courses
        const retakeRows = document.querySelectorAll('.retake-row');
        retakeRows.forEach(row => {
            const oldGrade = parseFloat(row.querySelector('.retake-old-grade').value) || 0;
            const newGrade = parseFloat(row.querySelector('.retake-new-grade').value) || 0;
            const credits = parseFloat(row.querySelector('.retake-credits').value) || 0;
            
            // Adjust for retake: subtract old grade points and add new ones
            totalGradePoints += (newGrade - oldGrade) * credits;
            // Don't add credits again for retake courses as they're already counted in completed credits
        });
        
        // Calculate semester GPA
        const semesterGPA = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : 'N/A';
        
        // Calculate cumulative CGPA
        let cumulativeCGPA;
        if (creditsCompleted > 0) {
            const previousGradePoints = currentCGPA * creditsCompleted;
            const newTotalGradePoints = previousGradePoints + totalGradePoints;
            const newTotalCredits = creditsCompleted + totalCredits;
            cumulativeCGPA = (newTotalGradePoints / newTotalCredits).toFixed(2);
        } else {
            cumulativeCGPA = semesterGPA;
        }
        
        // Update results with animation
        animateValue(semesterGpaElement, 0, parseFloat(semesterGPA) || 0, 1000, semesterGPA === 'N/A');
        animateValue(totalCreditsElement, 0, totalCredits, 1000);
        animateValue(cumulativeCgpaElement, 0, parseFloat(cumulativeCGPA) || 0, 1000, cumulativeCGPA === 'N/A');
    }

    // Animate number changes
    function animateValue(element, start, end, duration, isNA = false) {
        if (isNA) {
            element.textContent = 'N/A';
            return;
        }
        
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end.toFixed(2);
                clearInterval(timer);
            } else {
                element.textContent = current.toFixed(2);
            }
        }, 16);
    }

    // Reset calculator
    function resetCalculator() {
        document.getElementById('current-cgpa').value = '';
        document.getElementById('credits-completed').value = '';
        coursesContainer.innerHTML = '';
        retakeContainer.innerHTML = '';
        semesterGpaElement.textContent = 'N/A';
        totalCreditsElement.textContent = '0';
        cumulativeCgpaElement.textContent = 'N/A';
        courseCount = 0;
        retakeCount = 0;
        addCourseRow();
    }

    // Event listeners
    addCourseBtn.addEventListener('click', addCourseRow);
    addRetakeBtn.addEventListener('click', addRetakeRow);
    calculateBtn.addEventListener('click', calculateGPA);
    resetBtn.addEventListener('click', resetCalculator);

    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// Hide loading overlay when page is fully loaded
window.addEventListener('load', function() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
        }, 500);
    }
});