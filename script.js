// --- Global State & Data Simulation ---
// Change this role to test different permissions: 'Manager', 'HR', 'Employee', 'Admin'
let CURRENT_USER_ROLE = 'Manager';
const SALARY_PERMISSION_ROLES = ['Admin', 'HR'];

let employeeData = {
    id: 'EMP183',
    name: 'Shahjalal Noman',
    role: 'Manager', // The role of the employee whose profile is being viewed/edited
    designation: 'Project Manager',
    dept: 'Product Development',
    dob: '2022-05-15',
    phone: '555-1234',
    email: 'noman.cse@company.com',
    address: '123 Corporate Ave, City, ST 90210',
    hireDate: '2018-08-01',
    manager: 'Hasanuzzaman',
    salary: 95000,
    raiseDate: '2024-01-01',
    bonus: '20% of Base',
    pto: '15 Days'
};

document.addEventListener('DOMContentLoaded', () => {
    // Start by showing only the registration form
    showForm('register-form');
});

// --- AUTHENTICATION FUNCTIONS ---

function showForm(formId) {
    const authContainers = document.querySelectorAll('.container');
    const appContainer = document.getElementById('app-container');

    // Hide all auth forms and the app container
    authContainers.forEach(c => c.classList.add('hidden'));
    appContainer.classList.add('hidden');

    // Show the requested container
    if (formId === 'app') {
        appContainer.classList.remove('hidden');
        initializeProfileSystem();
    } else {
        document.getElementById(formId).classList.remove('hidden');
    }
}

function handleLogin() {
    const usernameInput = document.getElementById('log-username');
    const passwordInput = document.getElementById('log-password');

    // Simple validation check for demo purposes
    if (usernameInput.value.length < 4 || passwordInput.value.length < 6) {
        alert("❌ Login failed! (Demo: Username 4+ chars, Password 6+ chars)");
        return;
    }

    // SIMULATE ROLE ASSIGNMENT based on username first letter
    const firstLetter = usernameInput.value.charAt(0).toUpperCase();
    if (firstLetter === 'A') CURRENT_USER_ROLE = 'Admin';
    else if (firstLetter === 'H') CURRENT_USER_ROLE = 'HR';
    else if (firstLetter === 'M') CURRENT_USER_ROLE = 'Manager';
    else CURRENT_USER_ROLE = 'Employee';

    alert(`✅ Login successful! Welcome ${usernameInput.value}.\nYour access role: ${CURRENT_USER_ROLE}`);

    showForm('app');
    passwordInput.value = '';
}

function handleLogout() {
    alert("✅ Logged out successfully.");
    document.getElementById('profile-area').innerHTML = '';
    showForm('login-form');
}

// --- EMPLOYEE PROFILE SYSTEM FUNCTIONS ---
function initializeProfileSystem() {
    const profileArea = document.getElementById('profile-area');

    profileArea.innerHTML = `
        <div id="profile-view">
            <header>
                <h2 id="employee-name"></h2>
                <p id="employee-role" class="tag manager"></p>
                <p class="current-user-info">
                    Logged in as: <span id="current-user-role-display">${CURRENT_USER_ROLE}</span>
                </p>
            </header>

            <section class="profile-section">
                <h3>Personal Information</h3>
                <div class="info-grid">
                    <div class="info-item"><strong>Employee ID:</strong> <span id="info-id"></span></div>
                    <div class="info-item"><strong>Date of Birth:</strong> <span id="info-dob"></span></div>
                    <div class="info-item"><strong>Phone:</strong> <span id="info-phone"></span></div>
                    <div class="info-item"><strong>Email:</strong> <span id="info-email"></span></div>
                    <div class="info-item full-row"><strong>Address:</strong> <span id="info-address"></span></div>
                </div>
            </section>

            <section class="profile-section">
                <h3>Employment Details</h3>
                <div class="info-grid">
                    <div class="info-item"><strong>Designation:</strong> <span id="info-designation"></span></div>
                    <div class="info-item"><strong>Department:</strong> <span id="info-dept"></span></div>
                    <div class="info-item"><strong>Hire Date:</strong> <span id="info-hiredate"></span></div>
                    <div class="info-item"><strong>Reporting Manager:</strong> <span id="info-manager"></span></div>
                </div>
            </section>

            <section class="profile-section restricted" id="salary-info">
                <h3>Compensation & Benefits</h3>
                <div class="info-grid">
                    <div class="info-item"><strong>Base Salary (Annual):</strong> <span id="info-salary"></span></div>
                    <div class="info-item"><strong>Last Raise Date:</strong> <span id="info-raise"></span></div>
                    <div class="info-item"><strong>Bonus Eligibility:</strong> <span id="info-bonus"></span></div>
                    <div class="info-item"><strong>Time Off Balance:</strong> <span id="info-pto"></span></div>
                </div>
            </section>

            <div class="action-buttons">
                <button class="btn primary" onclick="toggleProfileView(true)">Edit Profile</button>
                <button class="btn secondary" onclick="alert('🖨️ Printing...')">Print Profile</button>
            </div>
        </div>

        <div id="edit-form" class="hidden">
            <h2>Edit Employee Profile</h2>
            <form id="employee-form" onsubmit="event.preventDefault(); saveProfile()">
                
                <fieldset>
                    <legend>Personal & Contact</legend>
                    <div class="input-grid">
                        <div class="input-group">
                            <label for="edit-id">Employee ID</label>
                            <input type="text" id="edit-id" readonly>
                        </div>
                        <div class="input-group">
                            <label for="edit-name">Full Name</label>
                            <input type="text" id="edit-name" required>
                        </div>
                        <div class="input-group">
                            <label for="edit-dob">Date of Birth</label>
                            <input type="date" id="edit-dob" required>
                        </div>
                        <div class="input-group">
                            <label for="edit-phone">Phone</label>
                            <input type="tel" id="edit-phone">
                        </div>
                        <div class="input-group full-width">
                            <label for="edit-email">Email</label>
                            <input type="email" id="edit-email" required>
                        </div>
                        <div class="input-group full-width">
                            <label for="edit-address">Address</label>
                            <textarea id="edit-address"></textarea>
                        </div>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Employment & Role</legend>
                    <div class="input-grid">
                        <div class="input-group">
                            <label for="edit-designation">Designation</label>
                            <input type="text" id="edit-designation" required>
                        </div>
                        <div class="input-group">
                            <label for="edit-dept">Department</label>
                            <select id="edit-dept">
                                <option value="Product Development">Product Development</option>
                                <option value="HR">Human Resources</option>
                                <option value="Finance">Finance</option>
                            </select>
                        </div>
                        <div class="input-group">
                            <label for="edit-hiredate">Hire Date</label>
                            <input type="date" id="edit-hiredate" readonly>
                        </div>
                        <div class="input-group">
                            <label for="edit-manager">Reporting Manager</label>
                            <input type="text" id="edit-manager">
                        </div>
                        <div class="input-group full-width">
                            <label for="edit-userrole">Employee Role</label>
                            <select id="edit-userrole">
                                <option value="Employee">Employee</option>
                                <option value="Manager">Manager</option>
                                <option value="HR">HR Specialist</option>
                                <option value="Admin">System Admin</option>
                            </select>
                        </div>
                    </div>
                </fieldset>

                <fieldset id="edit-salary-fieldset" class="restricted-edit">
                    <legend>Salary (HR Access Only)</legend>
                    <div class="input-grid">
                        <div class="input-group">
                            <label for="edit-salary">Base Salary (Annual)</label>
                            <input type="number" id="edit-salary" step="1000">
                        </div>
                        <div class="input-group">
                            <label for="edit-raise">Last Raise Date</label>
                            <input type="date" id="edit-raise">
                        </div>
                    </div>
                </fieldset>

                <div class="form-actions">
                    <button type="submit" class="btn primary">Save Changes</button>
                    <button type="button" class="btn secondary" onclick="toggleProfileView(false)">Cancel</button>
                </div>
            </form>
        </div>
    `;

    loadProfileData(employeeData);
    enforceRestrictions(CURRENT_USER_ROLE);
}

function toggleProfileView(showEdit) {
    const profileView = document.getElementById('profile-view');
    const editForm = document.getElementById('edit-form');

    if (showEdit) {
        populateEditForm(employeeData);
        profileView.classList.add('hidden');
        editForm.classList.remove('hidden');
    } else {
        editForm.classList.add('hidden');
        profileView.classList.remove('hidden');
    }
}

function loadProfileData(data) {
    document.getElementById('employee-name').textContent = data.name;
    document.getElementById('employee-role').textContent = `Role: ${data.role}`;
    document.getElementById('employee-role').className = `tag ${data.role.toLowerCase()}`;

    document.getElementById('info-id').textContent = data.id;
    document.getElementById('info-dob').textContent = data.dob.split('-').reverse().join('/');
    document.getElementById('info-phone').textContent = data.phone;
    document.getElementById('info-email').textContent = data.email;
    document.getElementById('info-address').textContent = data.address;

    document.getElementById('info-designation').textContent = data.designation;
    document.getElementById('info-dept').textContent = data.dept;
    document.getElementById('info-hiredate').textContent = data.hireDate.split('-').reverse().join('/');
    document.getElementById('info-manager').textContent = data.manager;

    document.getElementById('info-salary').textContent = `$${data.salary.toLocaleString()}`;
    document.getElementById('info-raise').textContent = data.raiseDate.split('-').reverse().join('/');
    document.getElementById('info-bonus').textContent = data.bonus;
    document.getElementById('info-pto').textContent = data.pto;
}

function populateEditForm(data) {
    document.getElementById('edit-id').value = data.id;
    document.getElementById('edit-name').value = data.name;
    document.getElementById('edit-dob').value = data.dob;
    document.getElementById('edit-phone').value = data.phone;
    document.getElementById('edit-email').value = data.email;
    document.getElementById('edit-address').value = data.address;

    document.getElementById('edit-designation').value = data.designation;
    document.getElementById('edit-dept').value = data.dept;
    document.getElementById('edit-hiredate').value = data.hireDate;
    document.getElementById('edit-manager').value = data.manager;
    document.getElementById('edit-userrole').value = data.role;

    document.getElementById('edit-salary').value = data.salary;
    document.getElementById('edit-raise').value = data.raiseDate;
}

function saveProfile() {
    employeeData.name = document.getElementById('edit-name').value;
    employeeData.email = document.getElementById('edit-email').value;
    employeeData.designation = document.getElementById('edit-designation').value;
    employeeData.role = document.getElementById('edit-userrole').value;

    if (SALARY_PERMISSION_ROLES.includes(CURRENT_USER_ROLE)) {
        employeeData.salary = parseFloat(document.getElementById('edit-salary').value);
        employeeData.raiseDate = document.getElementById('edit-raise').value;
    }

    loadProfileData(employeeData);
    toggleProfileView(false);
    alert(`✅ Profile for ${employeeData.name} updated successfully!`);
}

function enforceRestrictions(userRole) {
    const hasSalaryAccess = SALARY_PERMISSION_ROLES.includes(userRole);

    const salarySectionView = document.getElementById('salary-info');
    if (salarySectionView) {
        salarySectionView.classList.toggle('restricted', !hasSalaryAccess);
    }

    const salaryFieldsetEdit = document.getElementById('edit-salary-fieldset');
    if (salaryFieldsetEdit) {
        const inputs = salaryFieldsetEdit.querySelectorAll('input, select, textarea');
        if (!hasSalaryAccess) {
            salaryFieldsetEdit.classList.add('restricted-edit');
            inputs.forEach(input => {
                input.disabled = true;
                input.placeholder = "Access Denied";
            });
        } else {
            salaryFieldsetEdit.classList.remove('restricted-edit');
            inputs.forEach(input => input.disabled = false);
        }
    }
}
