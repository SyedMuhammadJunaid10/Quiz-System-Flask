// // js/main.js
// // Main website functionality

// document.addEventListener('DOMContentLoaded', function() {
//     // Mobile menu toggle
//     const mobileMenuBtn = document.getElementById('mobileMenuBtn');
//     const navMenu = document.querySelector('.nav-menu');
    
//     if (mobileMenuBtn && navMenu) {
//         mobileMenuBtn.addEventListener('click', function() {
//             navMenu.classList.toggle('active');
//             this.classList.toggle('active');
//         });
        
//         // Close menu when clicking outside
//         document.addEventListener('click', function(e) {
//             if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
//                 navMenu.classList.remove('active');
//                 mobileMenuBtn.classList.remove('active');
//             }
//         });
        
//         // Close menu on link click
//         document.querySelectorAll('.nav-link').forEach(link => {
//             link.addEventListener('click', function() {
//                 navMenu.classList.remove('active');
//                 mobileMenuBtn.classList.remove('active');
//             });
//         });
//     }
    
//     // Tab functionality
//     document.querySelectorAll('.tab-btn').forEach(button => {
//         button.addEventListener('click', function() {
//             const tabId = this.getAttribute('data-tab');
            
//             // Remove active class from all tabs
//             document.querySelectorAll('.tab-btn').forEach(btn => {
//                 btn.classList.remove('active');
//             });
            
//             document.querySelectorAll('.tab-pane').forEach(pane => {
//                 pane.classList.remove('active');
//             });
            
//             // Add active class to current tab
//             this.classList.add('active');
//             document.getElementById(tabId).classList.add('active');
//         });
//     });
    

    
//     // Smooth scroll for anchor links
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function(e) {
//             const href = this.getAttribute('href');
            
//             if (href === '#') return;
            
//             e.preventDefault();
//             const target = document.querySelector(href);
            
//             if (target) {
//                 window.scrollTo({
//                     top: target.offsetTop - 100,
//                     behavior: 'smooth'
//                 });
//             }
//         });
//     });
    
//     // Form validation
//     // const forms = document.querySelectorAll('form');
//     // forms.forEach(form => {
//     //     form.addEventListener('submit', function(e) {
//     //         e.preventDefault();
            
//     //         // Basic validation
//     //         const inputs = this.querySelectorAll('input[required]');
//     //         let isValid = true;
            
//     //         inputs.forEach(input => {
//     //             if (!input.value.trim()) {
//     //                 isValid = false;
//     //                 input.style.borderColor = 'var(--danger-color)';
//     //             } else {
//     //                 input.style.borderColor = '';
//     //             }
//     //         });
            
//             // if (isValid) {
//             //     // Show success message
//             //     showNotification('Form submitted successfully!', 'success');
//             //     this.reset();
//             // } 
//             // else {
//             //     showNotification('Please fill in all required fields', 'error');
//             // }
//     //     });
//     // });
    
//     // Initialize tooltips
//     initTooltips();
    
//     // Initialize counters for stats
//     initCounters();
    
//     // Add scroll animation
//     initScrollAnimation();
// });

// // Notification system
// function showNotification(message, type = 'info') {
//     // Create notification element
//     const notification = document.createElement('div');
//     notification.className = `notification notification-${type}`;
//     notification.innerHTML = `
//         <div class="notification-content">
//             <i class="fas fa-${getNotificationIcon(type)}"></i>
//             <span>${message}</span>
//         </div>
//         <button class="notification-close">&times;</button>
//     `;
    
//     // Add styles if not exists
//     if (!document.querySelector('#notification-styles')) {
//         const styles = document.createElement('style');
//         styles.id = 'notification-styles';
//         styles.textContent = `
//             .notification {
//                 position: fixed;
//                 top: 20px;
//                 right: 20px;
//                 background: white;
//                 border-radius: 8px;
//                 padding: 15px 20px;
//                 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
//                 display: flex;
//                 align-items: center;
//                 justify-content: space-between;
//                 min-width: 300px;
//                 max-width: 400px;
//                 transform: translateX(120%);
//                 transition: transform 0.3s ease;
//                 z-index: 10000;
//             }
            
//             .notification.show {
//                 transform: translateX(0);
//             }
            
//             .notification-success {
//                 border-left: 4px solid #2ecc71;
//             }
            
//             .notification-error {
//                 border-left: 4px solid #e74c3c;
//             }
            
//             .notification-info {
//                 border-left: 4px solid #3498db;
//             }
            
//             .notification-content {
//                 display: flex;
//                 align-items: center;
//                 gap: 10px;
//             }
            
//             .notification-content i {
//                 font-size: 1.2rem;
//             }
            
//             .notification-success .notification-content i {
//                 color: #2ecc71;
//             }
            
//             .notification-error .notification-content i {
//                 color: #e74c3c;
//             }
            
//             .notification-info .notification-content i {
//                 color: #3498db;
//             }
            
//             .notification-close {
//                 background: none;
//                 border: none;
//                 font-size: 1.5rem;
//                 color: #95a5a6;
//                 cursor: pointer;
//                 line-height: 1;
//                 margin-left: 10px;
//             }
//         `;
//         document.head.appendChild(styles);
//     }
    
//     // Add to page
//     document.body.appendChild(notification);
    
//     // Show notification
//     setTimeout(() => {
//         notification.classList.add('show');
//     }, 10);
    
//     // Auto remove after 5 seconds
//     const autoRemove = setTimeout(() => {
//         notification.classList.remove('show');
//         setTimeout(() => {
//             notification.remove();
//         }, 300);
//     }, 5000);
    
//     // Close button
//     notification.querySelector('.notification-close').addEventListener('click', function() {
//         clearTimeout(autoRemove);
//         notification.classList.remove('show');
//         setTimeout(() => {
//             notification.remove();
//         }, 300);
//     });
// }

// function getNotificationIcon(type) {
//     switch(type) {
//         case 'success': return 'check-circle';
//         case 'error': return 'exclamation-circle';
//         default: return 'info-circle';
//     }
// }

// // Initialize tooltips
// function initTooltips() {
//     const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
//     tooltipElements.forEach(element => {
//         element.addEventListener('mouseenter', function() {
//             const tooltipText = this.getAttribute('data-tooltip');
//             const tooltip = document.createElement('div');
//             tooltip.className = 'tooltip';
//             tooltip.textContent = tooltipText;
            
//             const rect = this.getBoundingClientRect();
//             tooltip.style.position = 'fixed';
//             tooltip.style.left = rect.left + rect.width / 2 + 'px';
//             tooltip.style.top = rect.top - 40 + 'px';
//             tooltip.style.transform = 'translateX(-50%)';
            
//             document.body.appendChild(tooltip);
            
//             this.tooltipElement = tooltip;
//         });
        
//         element.addEventListener('mouseleave', function() {
//             if (this.tooltipElement) {
//                 this.tooltipElement.remove();
//                 this.tooltipElement = null;
//             }
//         });
//     });
// }

// // Animated counters
// function initCounters() {
//     const counters = document.querySelectorAll('.counter');
    
//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 const counter = entry.target;
//                 const target = +counter.getAttribute('data-target');
//                 const duration = 2000; // 2 seconds
//                 const step = target / (duration / 16); // 60fps
//                 let current = 0;
                
//                 const updateCounter = () => {
//                     current += step;
//                     if (current < target) {
//                         counter.textContent = Math.floor(current);
//                         requestAnimationFrame(updateCounter);
//                     } else {
//                         counter.textContent = target;
//                     }
//                 };
                
//                 updateCounter();
//                 observer.unobserve(counter);
//             }
//         });
//     }, { threshold: 0.5 });
    
//     counters.forEach(counter => {
//         observer.observe(counter);
//     });
// }

// // Scroll animation for elements
// function initScrollAnimation() {
//     const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    
//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('animated');
//             }
//         });
//     }, { threshold: 0.1 });
    
//     animatedElements.forEach(element => {
//         observer.observe(element);
//     });
// }



// // Contact form submission
// function handleContactForm() {
//     const contactForm = document.getElementById('contactForm');
    
//     if (contactForm) {
//         contactForm.addEventListener('submit', async function(e) {
//             e.preventDefault();
            
//             const formData = new FormData(this);
//             const submitBtn = this.querySelector('button[type="submit"]');
//             const originalText = submitBtn.innerHTML;
            
//             try {
//                 submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
//                 submitBtn.disabled = true;
                
//                 // Simulate API call
//                 await new Promise(resolve => setTimeout(resolve, 1500));
                
//                 showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
//                 this.reset();
//             } catch (error) {
//                 showNotification('Failed to send message. Please try again.', 'error');
//             } finally {
//                 submitBtn.innerHTML = originalText;
//                 submitBtn.disabled = false;
//             }
//         });
//     }
// }

// // Initialize when page loads
// window.addEventListener('load', function() {
//     handleContactForm();
    
//     // Add loading animation
//     document.body.classList.add('loaded');
// });