   // Toggle sidebar on mobile
        document.getElementById('toggleSidebar').addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('active');
        });

        // Page navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all menu items
                document.querySelectorAll('.menu-item').forEach(i => {
                    i.classList.remove('active');
                });
                
                // Add active class to clicked item
                this.classList.add('active');
                
                // Hide all pages
                document.querySelectorAll('.page-content').forEach(page => {
                    page.classList.remove('active');
                });
                
                // Show selected page
                const pageId = this.getAttribute('data-page') + '-page';
                document.getElementById(pageId).classList.add('active');
            });
        });

        // Settings panel navigation
        document.querySelectorAll('.settings-nav-item').forEach(item => {
            item.addEventListener('click', function() {
                // Remove active class from all items
                document.querySelectorAll('.settings-nav-item').forEach(i => {
                    i.classList.remove('active');
                });
                
                // Add active class to clicked item
                this.classList.add('active');
                
                // Hide all panels
                document.querySelectorAll('.settings-panel').forEach(panel => {
                    panel.classList.remove('active');
                });
                
                // Show selected panel
                const panelId = this.getAttribute('data-panel') + '-panel';
                document.getElementById(panelId).classList.add('active');
            });
        });

        // Toggle switch functionality
        document.querySelectorAll('.toggle-switch input').forEach(switchEl => {
            switchEl.addEventListener('change', function() {
                const parent = this.closest('.toggle-group');
                if (this.checked) {
                    parent.style.backgroundColor = 'rgba(76, 201, 240, 0.1)';
                } else {
                    parent.style.backgroundColor = 'transparent';
                }
            });
        });

        // Initialize toggles
        document.querySelectorAll('.toggle-switch input:checked').forEach(switchEl => {
            const parent = switchEl.closest('.toggle-group');
            parent.style.backgroundColor = 'rgba(76, 201, 240, 0.1)';
        });

        // Save settings button
        document.getElementById('saveSettingsBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Changes Saved';
                this.style.backgroundColor = 'var(--success)';
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-save"></i> Save Changes';
                    this.style.backgroundColor = 'var(--primary)';
                }, 2000);
            }, 1500);
        });

        // Create plan button
        document.getElementById('createPlanBtn').addEventListener('click', function() {
            alert('Opening plan creation wizard...');
        });

        // Simulate notification click
        const notifications = document.querySelectorAll('.nav-icon');
        notifications.forEach(icon => {
            icon.addEventListener('click', function() {
                const badge = this.querySelector('.badge');
                if (badge) {
                    badge.style.display = 'none';
                }
            });
        });

        // Plan card interactions
        const planCards = document.querySelectorAll('.plan-card');
        planCards.forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('btn')) {
                    const planName = this.querySelector('.plan-name').textContent;
                    alert(`Editing ${planName} plan`);
                }
            });
        });