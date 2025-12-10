// Authentication elements
const authSection = document.getElementById('authSection');
const calculatorSection = document.getElementById('calculatorSection');
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');
const loginFormDiv = document.getElementById('loginForm');
const registerFormDiv = document.getElementById('registerForm');
const userNameDisplay = document.getElementById('userName');

// Calculator elements
const form = document.getElementById('calculatorForm');
const resultsSection = document.getElementById('results');
const earningsInput = document.getElementById('earnings');
const cyclesInput = document.getElementById('cycles');

// Result display elements
const contractsValue = document.getElementById('contracts');
const totalMeetingsValue = document.getElementById('totalMeetings');
const dailyMeetingsValue = document.getElementById('dailyMeetings');

// Check if user is already logged in on page load
window.addEventListener('load', function() {
    checkAuthStatus();
});

/**
 * Check if user is logged in and show appropriate section
 */
function checkAuthStatus() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        showCalculator(currentUser);
    } else {
        showAuth();
    }
}

/**
 * Get current logged in user from localStorage
 */
function getCurrentUser() {
    const userEmail = localStorage.getItem('currentUser');
    if (!userEmail) return null;
    
    const users = getUsers();
    return users.find(user => user.email === userEmail);
}

/**
 * Get all users from localStorage
 */
function getUsers() {
    const usersJson = localStorage.getItem('users');
    return usersJson ? JSON.parse(usersJson) : [];
}

/**
 * Save users to localStorage
 */
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

/**
 * Show authentication section
 */
function showAuth() {
    authSection.classList.remove('hidden');
    calculatorSection.classList.add('hidden');
}

/**
 * Show calculator section with user info
 */
function showCalculator(user) {
    authSection.classList.add('hidden');
    calculatorSection.classList.remove('hidden');
    userNameDisplay.textContent = `${user.firstName} ${user.lastName}`;
    
    // Check if user has percent set (for old users)
    if (!user.percent) {
        alert('Uwaga: Nie masz ustawionego procentu prowizji. Przejdź do zakładki "Twój procent" i ustaw swój procent.');
    }
    
    earningsInput.focus();
}

/**
 * Show register form
 */
function showRegister(event) {
    event.preventDefault();
    loginFormDiv.classList.add('hidden');
    registerFormDiv.classList.remove('hidden');
}

/**
 * Show login form
 */
function showLogin(event) {
    event.preventDefault();
    registerFormDiv.classList.add('hidden');
    loginFormDiv.classList.remove('hidden');
}

/**
 * Handle login form submission
 */
loginFormElement.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', email);
        showCalculator(user);
        loginFormElement.reset();
    } else {
        alert('Nieprawidłowy email lub hasło!');
    }
});

/**
 * Handle register form submission
 */
registerFormElement.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('registerFirstName').value.trim();
    const lastName = document.getElementById('registerLastName').value.trim();
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const password = document.getElementById('registerPassword').value;
    const percent = parseFloat(document.getElementById('registerPercent').value);
    
    const users = getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        alert('Użytkownik z tym adresem email już istnieje!');
        return;
    }
    
    // Validate percent
    if (!percent || percent <= 0 || percent > 100) {
        alert('Procent musi być wartością od 1 do 100!');
        return;
    }
    
    // Create new user
    const newUser = {
        firstName,
        lastName,
        email,
        password,
        percent
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Log in the new user
    localStorage.setItem('currentUser', email);
    showCalculator(newUser);
    registerFormElement.reset();
    
    // Switch back to login form for next time
    showLogin(event);
});

/**
 * Logout user
 */
function logout() {
    // Clear current session but keep user data and contracts
    localStorage.removeItem('currentUser');
    
    // Reset calculator
    resultsSection.classList.add('hidden');
    form.reset();
    
    // Hide add contract form if visible
    const addForm = document.getElementById('addContractForm');
    if (addForm) {
        addForm.classList.add('hidden');
        document.getElementById('contractFormElement').reset();
    }
    
    // Show auth
    showAuth();
}

// Handle calculator form submission
form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Get input values
    const earnings = parseFloat(earningsInput.value);
    const cycles = parseFloat(cyclesInput.value);
    
    // Validate inputs
    if (!earnings || !cycles || earnings <= 0 || cycles <= 0) {
        alert('Proszę wypełnić wszystkie pola poprawnymi wartościami.');
        return;
    }
    
    // Calculate results
    const results = calculateMeetings(earnings, cycles);
    
    // Display results
    displayResults(results);
    
    // Scroll to results smoothly
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
});

/**
 * Calculate the required meetings based on earnings and cycles
 * @param {number} earnings - Target earnings for the month
 * @param {number} cycles - Number of work cycles planned
 * @returns {object} Object containing contracts, total meetings, and daily meetings
 */
function calculateMeetings(earnings, cycles) {
    // X = ceiling(earnings / 7000)
    const contracts = Math.ceil(earnings / 7000);
    
    // Y = X * 12
    const totalMeetings = contracts * 12;
    
    // Z = Y / cycles (rounded UP to whole number)
    const dailyMeetings = Math.ceil(totalMeetings / cycles);
    
    return {
        contracts: contracts,
        totalMeetings: totalMeetings,
        dailyMeetings: dailyMeetings
    };
}

/**
 * Display the calculation results
 * @param {object} results - Calculated results object
 */
function displayResults(results) {
    // Update result values with animation
    animateValue(contractsValue, results.contracts);
    animateValue(totalMeetingsValue, results.totalMeetings);
    animateValue(dailyMeetingsValue, results.dailyMeetings);
    
    // Show results section
    resultsSection.classList.remove('hidden');
}

/**
 * Animate number counting up
 * @param {HTMLElement} element - Element to animate
 * @param {number} endValue - Final value to display
 */
function animateValue(element, endValue) {
    const duration = 1000; // 1 second
    const startValue = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = startValue + (endValue - startValue) * easeOutQuart;
        
        // Format the display value (always whole numbers)
        element.textContent = Math.floor(currentValue);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            // Ensure final value is exact
            element.textContent = endValue;
        }
    }
    
    requestAnimationFrame(update);
}

/**
 * Reset the form and hide results
 */
function resetForm() {
    // Hide results
    resultsSection.classList.add('hidden');
    
    // Reset form
    form.reset();
    
    // Scroll back to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Focus on first input
    setTimeout(() => {
        earningsInput.focus();
    }, 500);
}

// ============================================
// CONTRACTS AND COMMISSION MANAGEMENT
// ============================================

/**
 * Show main tab (calculator, contracts, commission, percent)
 */
function showMainTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.main-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Find the clicked button and make it active
    const clickedButton = Array.from(document.querySelectorAll('.main-tab')).find(
        btn => btn.textContent.trim().includes(
            tabName === 'calculator' ? 'Kalkulator' : 
            tabName === 'contracts' ? 'Moje umowy' : 
            tabName === 'commission' ? 'Moja prowizja' : 'Twój procent'
        )
    );
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
    
    // Update tab content
    document.getElementById('calculatorTab').classList.add('hidden');
    document.getElementById('contractsTab').classList.add('hidden');
    document.getElementById('commissionTab').classList.add('hidden');
    document.getElementById('percentTab').classList.add('hidden');
    
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    // Refresh data if needed
    if (tabName === 'contracts') {
        renderContracts();
    } else if (tabName === 'commission') {
        renderCommission();
    } else if (tabName === 'percent') {
        renderPercent();
    }
}

/**
 * Show sub tab (inProcess, toPayout)
 */
function showSubTab(tabName) {
    // Update sub tab buttons
    document.querySelectorAll('.sub-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Find the clicked button and make it active
    const clickedButton = Array.from(document.querySelectorAll('.sub-tab')).find(
        btn => btn.textContent.trim().includes(
            tabName === 'inProcess' ? 'Umowy w procesie' : 'Umowy do wypłacenia'
        )
    );
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
    
    // Update sub tab content
    document.getElementById('inProcessTab').classList.add('hidden');
    document.getElementById('toPayoutTab').classList.add('hidden');
    
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    // Refresh data
    renderContracts();
}

/**
 * Show add contract form
 */
function showAddContractForm() {
    document.getElementById('addContractForm').classList.remove('hidden');
    document.getElementById('clientName').focus();
}

/**
 * Hide add contract form
 */
function hideAddContractForm() {
    document.getElementById('addContractForm').classList.add('hidden');
    document.getElementById('contractFormElement').reset();
}

/**
 * Get contracts for current user
 */
function getUserContracts() {
    const currentUser = getCurrentUser();
    if (!currentUser) return [];
    
    const contractsKey = `contracts_${currentUser.email}`;
    const contractsJson = localStorage.getItem(contractsKey);
    const contracts = contractsJson ? JSON.parse(contractsJson) : [];
    
    // Migrate old contracts that don't have commission field
    let needsSave = false;
    contracts.forEach(contract => {
        if (contract.margin && !contract.commission) {
            // Calculate commission for old contracts
            const percent = currentUser.percent || 100;
            contract.commission = (contract.margin * percent) / 100;
            needsSave = true;
        }
    });
    
    if (needsSave) {
        saveUserContracts(contracts);
    }
    
    return contracts;
}

/**
 * Save contracts for current user
 */
function saveUserContracts(contracts) {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const contractsKey = `contracts_${currentUser.email}`;
    localStorage.setItem(contractsKey, JSON.stringify(contracts));
}

/**
 * Handle contract form submission
 */
document.getElementById('contractFormElement').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const clientName = document.getElementById('clientName').value.trim();
    const margin = parseFloat(document.getElementById('margin').value);
    
    if (!clientName || !margin || margin <= 0) {
        alert('Proszę wypełnić wszystkie pola poprawnymi wartościami.');
        return;
    }
    
    // Get user's percent
    const currentUser = getCurrentUser();
    if (!currentUser || !currentUser.percent) {
        alert('Błąd: Nie można pobrać Twojego procentu. Proszę wylogować się i zalogować ponownie.');
        return;
    }
    
    // Calculate commission based on user's percent
    const commission = (margin * currentUser.percent) / 100;
    
    // Create new contract
    const contracts = getUserContracts();
    const newContract = {
        id: Date.now(),
        clientName: clientName,
        margin: margin,
        commission: commission,
        finalized: false,
        dateAdded: new Date().toISOString()
    };
    
    contracts.push(newContract);
    saveUserContracts(contracts);
    
    // Reset form and hide
    hideAddContractForm();
    
    // Render contracts
    renderContracts();
});

/**
 * Render contracts list
 */
function renderContracts() {
    const contracts = getUserContracts();
    const inProcessContracts = contracts.filter(c => !c.finalized);
    const finalizedContracts = contracts.filter(c => c.finalized);
    
    // Render in-process contracts
    const contractsList = document.getElementById('contractsList');
    if (inProcessContracts.length === 0) {
        contractsList.innerHTML = '<p class="empty-state">Brak umów w procesie. Dodaj pierwszą umowę!</p>';
        document.getElementById('totalPotential').classList.add('hidden');
    } else {
        contractsList.innerHTML = inProcessContracts.map(contract => `
            <div class="contract-item">
                <div class="contract-info">
                    <p class="contract-name">${contract.clientName}</p>
                    <p class="contract-margin">Twoja prowizja: <span>${contract.commission.toLocaleString('pl-PL')}</span> zł</p>
                </div>
                <div class="contract-actions">
                    <button class="btn-finalize" onclick="toggleFinalizeContract(${contract.id})">
                        ✓ Klient sfinalizowany
                    </button>
                    <button class="btn-delete" onclick="deleteContract(${contract.id})">
                        🗑️ Usuń
                    </button>
                </div>
            </div>
        `).join('');
        
        // Calculate and show total potential (sum of commissions)
        const totalPotential = inProcessContracts.reduce((sum, c) => sum + c.commission, 0);
        document.getElementById('totalPotentialAmount').textContent = totalPotential.toLocaleString('pl-PL');
        document.getElementById('totalPotential').classList.remove('hidden');
    }
    
    // Render finalized contracts in "To Payout" tab
    const finalizedList = document.getElementById('finalizedContractsList');
    if (finalizedContracts.length === 0) {
        finalizedList.innerHTML = '<p class="empty-state">Brak sfinalizowanych umów</p>';
    } else {
        finalizedList.innerHTML = finalizedContracts.map(contract => `
            <div class="contract-item finalized">
                <div class="contract-info">
                    <p class="contract-name">${contract.clientName}</p>
                    <p class="contract-margin finalized-margin">Twoja prowizja: <span>${contract.commission.toLocaleString('pl-PL')}</span> zł</p>
                </div>
                <div class="contract-actions">
                    <button class="btn-finalize" onclick="toggleFinalizeContract(${contract.id})">
                        ↩️ Cofnij finalizację
                    </button>
                    <button class="btn-delete" onclick="deleteContract(${contract.id})">
                        🗑️ Usuń
                    </button>
                </div>
            </div>
        `).join('');
    }
}

/**
 * Toggle finalize contract
 */
function toggleFinalizeContract(contractId) {
    const contracts = getUserContracts();
    const contract = contracts.find(c => c.id === contractId);
    
    if (!contract) return;
    
    // Toggle finalized status
    contract.finalized = !contract.finalized;
    
    // Show success toast if finalizing (show commission, not margin)
    if (contract.finalized) {
        showSuccessToast(contract.commission);
    }
    
    saveUserContracts(contracts);
    renderContracts();
    renderCommission();
}

/**
 * Delete contract with confirmation
 */
function deleteContract(contractId) {
    if (!confirm('Na pewno chcesz usunąć tego klienta?')) {
        return;
    }
    
    const contracts = getUserContracts();
    const updatedContracts = contracts.filter(c => c.id !== contractId);
    
    saveUserContracts(updatedContracts);
    renderContracts();
    renderCommission();
}

/**
 * Show success toast
 */
function showSuccessToast(amount) {
    const toast = document.getElementById('successToast');
    const overlay = document.getElementById('toastOverlay');
    const toastAmount = document.getElementById('toastAmount');
    
    toastAmount.textContent = amount.toLocaleString('pl-PL');
    overlay.classList.remove('hidden');
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
        overlay.classList.add('hidden');
    }, 3000);
}

/**
 * Render commission tab
 */
function renderCommission() {
    const contracts = getUserContracts();
    const finalizedContracts = contracts.filter(c => c.finalized);
    
    // Calculate total commission from finalized contracts
    const totalCommission = finalizedContracts.reduce((sum, c) => sum + c.commission, 0);
    document.getElementById('commissionTotalAmount').textContent = totalCommission.toLocaleString('pl-PL');
    
    // Render finalized contracts
    const commissionList = document.getElementById('commissionContractsList');
    if (finalizedContracts.length === 0) {
        commissionList.innerHTML = '<p class="empty-state">Brak sfinalizowanych umów</p>';
    } else {
        commissionList.innerHTML = finalizedContracts.map(contract => `
            <div class="contract-item finalized">
                <div class="contract-info">
                    <p class="contract-name">${contract.clientName}</p>
                    <p class="contract-margin finalized-margin">Twoja prowizja: <span>${contract.commission.toLocaleString('pl-PL')}</span> zł</p>
                </div>
            </div>
        `).join('');
    }
}

// Add input validation feedback
[earningsInput, cyclesInput].forEach(input => {
    input.addEventListener('input', function() {
        if (this.value && parseFloat(this.value) <= 0) {
            this.setCustomValidity('Wartość musi być większa od 0');
        } else {
            this.setCustomValidity('');
        }
    });
});

// Add validation for margin input
const marginInput = document.getElementById('margin');
if (marginInput) {
    marginInput.addEventListener('input', function() {
        if (this.value && parseFloat(this.value) <= 0) {
            this.setCustomValidity('Marża musi być większa od 0');
        } else {
            this.setCustomValidity('');
        }
    });
    
    marginInput.addEventListener('keydown', function(e) {
        if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
            e.preventDefault();
        }
    });
}

// Prevent negative values
[earningsInput, cyclesInput].forEach(input => {
    input.addEventListener('keydown', function(e) {
        // Prevent minus sign, plus sign, and 'e' (exponential notation)
        if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
            e.preventDefault();
        }
    });
});

// ============================================
// PERCENT MANAGEMENT
// ============================================

/**
 * Render percent tab
 */
function renderPercent() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    document.getElementById('currentPercent').textContent = currentUser.percent || 0;
    document.getElementById('newPercent').value = currentUser.percent || 0;
}

/**
 * Handle percent form submission
 */
document.getElementById('percentFormElement').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const newPercent = parseFloat(document.getElementById('newPercent').value);
    
    if (!newPercent || newPercent <= 0 || newPercent > 100) {
        alert('Procent musi być wartością od 1 do 100!');
        return;
    }
    
    // Update user's percent
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    
    if (userIndex !== -1) {
        users[userIndex].percent = newPercent;
        saveUsers(users);
        
        // Update display
        renderPercent();
        
        alert('Twój procent został zaktualizowany!');
    }
});

// Add validation for percent inputs
const percentInputs = [document.getElementById('registerPercent'), document.getElementById('newPercent')];
percentInputs.forEach(input => {
    if (input) {
        input.addEventListener('input', function() {
            const value = parseFloat(this.value);
            if (this.value && (value <= 0 || value > 100)) {
                this.setCustomValidity('Procent musi być wartością od 1 do 100');
            } else {
                this.setCustomValidity('');
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
                e.preventDefault();
            }
        });
    }
});

