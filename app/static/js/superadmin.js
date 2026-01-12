// super-admin/js/main.js
// Global variables
let currentModal = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    updateCurrentDate();
    
    // Set active navigation based on current page
    highlightCurrentPage();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize modals
    initializeModals();
});

// Update current date in topbar
function updateCurrentDate() {
    const currentDateElement = document.getElementById('currentDate');
    if (currentDateElement) {
        const now = new Date();
        currentDateElement.textContent = now.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
}

// Highlight current page in navigation
function highlightCurrentPage() {
    // Get current page from URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Remove active class from all links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current page link
    const pageMap = {
        'index.html': 'dashboard',
        'admins.html': 'admins',
        'teachers.html': 'teachers',
        'payment-plans.html': 'payment-plans',
        'transactions.html': 'transactions',
        'system-logs.html': 'system-logs',
        'settings.html': 'settings'
    };
    
    const currentPageId = pageMap[currentPage];
    if (currentPageId) {
        const activeLink = document.querySelector(`.nav-link[data-page="${currentPageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

// Set up event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 992 && 
                !sidebar.contains(e.target) && 
                !mobileMenuBtn.contains(e.target) &&
                sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterTable(searchTerm);
        });
    }
    
    // Filter functionality
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            applyFilters();
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
}

// Initialize modals
function initializeModals() {
    // Close modal buttons
    document.querySelectorAll('.modal-close, .btn-cancel').forEach(btn => {
        btn.addEventListener('click', function() {
            closeModal();
        });
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    });
    
    // Add admin button
    const addAdminBtn = document.getElementById('addAdminBtn');
    if (addAdminBtn) {
        addAdminBtn.addEventListener('click', function() {
            openModal('addAdminModal');
        });
    }
    
    // Add teacher button
    const addTeacherBtn = document.getElementById('addTeacherBtn');
    if (addTeacherBtn) {
        addTeacherBtn.addEventListener('click', function() {
            openModal('addTeacherModal');
        });
    }
    
    // Create plan button
    const createPlanBtn = document.getElementById('createPlanBtn');
    if (createPlanBtn) {
        createPlanBtn.addEventListener('click', function() {
            openModal('createPlanModal');
        });
    }
    
    // Delete confirmation handlers
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const type = this.getAttribute('data-type');
            showDeleteConfirmation(id, type);
        });
    });
}

// Open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        currentModal = modalId;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal() {
    if (currentModal) {
        const modal = document.getElementById(currentModal);
        if (modal) {
            modal.classList.remove('active');
        }
        currentModal = null;
        document.body.style.overflow = '';
    }
}

// Show delete confirmation
function showDeleteConfirmation(id, type) {
    const modal = document.getElementById('deleteModal');
    if (!modal) return;
    
    // Set modal content based on type
    const modalTitle = modal.querySelector('.modal-title');
    const modalBody = modal.querySelector('.modal-body');
    const confirmBtn = modal.querySelector('.btn-confirm-delete');
    
    let title = '';
    let message = '';
    
    // switch(type) {
    //     case 'admin':
    //         title = 'Delete Admin';
    //         message = 'Are you sure you want to delete this admin? This action cannot be undone.';
    //         break;
    //     case 'teacher':
    //         title = 'Delete Teacher';
    //         message = 'Are you sure you want to delete this teacher? All their quizzes and data will be removed.';
    //         break;
    //     // case 'plan':
    //     //     title = 'Delete Payment Plan';
    //     //     message = 'Are you sure you want to delete this payment plan? Existing subscriptions will remain active.';
    // //     //     break;
    //     default:
    //         title = 'Delete Item';
    //         message = 'Are you sure you want to delete this item?';
    // }
    
    modalTitle.textContent = title;
    modalBody.innerHTML = `<p>${message}</p>`;
    
    confirmBtn.onclick = function() {
        deleteItem(id, type);
        closeModal();
    };
    
    openModal('deleteModal');
}

// Delete item
function deleteItem(id, type) {
    // Simulate API call
    console.log(`Deleting ${type} with ID: ${id}`);
    
    // Show success message
    showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`, 'success');
    
    // In real application, you would make an API call here
    // then update the UI
}

// Filter table rows
function filterTable(searchTerm) {
    const table = document.querySelector('table');
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Apply filters
function applyFilters() {
    // This would filter table data based on multiple select filters
    console.log('Applying filters...');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Handle logout
// function handleLogout() {
//     if (confirm('Are you sure you want to logout?')) {
//         // In real app, this would make API call and redirect
//         window.location.href = 'login.html';
//     }
// }

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Add notification styles dynamically
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 15px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 300px;
    max-width: 400px;
    transform: translateX(120%);
    transition: transform 0.3s ease;
    z-index: 3000;
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    border-left: 4px solid #48bb78;
}

.notification-error {
    border-left: 4px solid #f56565;
}

.notification-warning {
    border-left: 4px solid #ed8936;
}

.notification-info {
    border-left: 4px solid #4299e1;
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 10px;
}

.notification-content i {
    font-size: 1.2rem;
}

.notification-success .notification-content i {
    color: #48bb78;
}

.notification-error .notification-content i {
    color: #f56565;
}

.notification-warning .notification-content i {
    color: #ed8936;
}

.notification-info .notification-content i {
    color: #4299e1;
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #a0aec0;
    cursor: pointer;
    line-height: 1;
    padding: 0;
    margin-left: 10px;
}
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);