const courses = [
    { id: 1, name: 'Web Development Bootcamp', instructor: 'John Doe', students: 150, status: 'Active' },
    { id: 2, name: 'Python for Data Science', instructor: 'Jane Smith', students: 200, status: 'Active' },
    { id: 3, name: 'Digital Marketing Mastery', instructor: 'Mike Johnson', students: 120, status: 'Active' },
    { id: 4, name: 'Machine Learning A-Z', instructor: 'Sarah Williams', students: 180, status: 'Active' },
    { id: 5, name: 'Graphic Design Fundamentals', instructor: 'Emily Brown', students: 95, status: 'Active' }
];

const users = [
    { id: 1, name: 'Admin User', email: 'admin@elearning.com', role: 'admin' },
    { id: 2, name: 'John Doe', email: 'john@elearning.com', role: 'instructor' },
    { id: 3, name: 'Jane Smith', email: 'jane@elearning.com', role: 'instructor' },
    { id: 4, name: 'Student One', email: 'student1@elearning.com', role: 'student' },
    { id: 5, name: 'Student Two', email: 'student2@elearning.com', role: 'student' }
];

function loadCourses(tableId) {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    
    tbody.innerHTML = '';
    courses.forEach(course => {
        tbody.innerHTML += `
            <tr>
                <td>${course.id}</td>
                <td>${course.name}</td>
                <td>${course.instructor}</td>
                <td>${course.students}</td>
                <td><span class="badge bg-success">${course.status}</span></td>
            </tr>
        `;
    });
}

function loadUsers(tableId) {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    
    tbody.innerHTML = '';
    users.forEach(user => {
        tbody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="badge bg-info">${user.role}</span></td>
            </tr>
        `;
    });
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email === 'admin@elearning.com' && password === 'admin') {
        window.location.href = 'admin-dashboard.html';
    } else if (email === 'instructor@elearning.com' && password === 'instructor') {
        window.location.href = 'instructor-dashboard.html';
    } else if (email === 'student@elearning.com' && password === 'student') {
        window.location.href = 'student-dashboard.html';
    } else {
        alert('Invalid credentials. Try:\nadmin@elearning.com / admin\ninstructor@elearning.com / instructor\nstudent@elearning.com / student');
    }
}

function handleRegister(event) {
    event.preventDefault();
    alert('Registration successful! You can now login.');
    window.location.href = 'login.html';
}

function logout() {
    alert('Logged out successfully!');
    window.location.href = '../index.html';
}
