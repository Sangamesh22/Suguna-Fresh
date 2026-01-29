// Suguna Smart Trace - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading verification
    setTimeout(function() {
        document.getElementById('loadingOverlay').classList.add('hidden');
    }, 2000);

    // Update scan count dynamically
    updateScanCount();
});

// Scan counter simulation
function updateScanCount() {
    const scanCount = document.querySelector('.scan-count strong');
    const statCards = document.querySelectorAll('.stat-number');
    
    if (scanCount) {
        let count = parseInt(scanCount.textContent);
        setInterval(function() {
            count += Math.floor(Math.random() * 3);
            scanCount.textContent = count;
            if (statCards[0]) statCards[0].textContent = count;
        }, 30000);
    }
}

// Rate product action
function rateProduct() {
    showModal('Rate This Product', `
        <div class="rating-modal">
            <p>How would you rate this product?</p>
            <div class="star-rating">
                <span onclick="submitRating(1)">⭐</span>
                <span onclick="submitRating(2)">⭐</span>
                <span onclick="submitRating(3)">⭐</span>
                <span onclick="submitRating(4)">⭐</span>
                <span onclick="submitRating(5)">⭐</span>
            </div>
        </div>
    `);
}

// Report issue action
function reportIssue() {
    showModal('Report an Issue', `
        <div class="report-modal">
            <p>Please describe the issue:</p>
            <select id="issueType" style="width:100%; padding:0.75rem; margin:0.5rem 0; border-radius:8px; border:1px solid #ccc;">
                <option>Quality Concern</option>
                <option>Packaging Damage</option>
                <option>Incorrect Information</option>
                <option>Other</option>
            </select>
            <textarea placeholder="Additional details..." style="width:100%; padding:0.75rem; margin:0.5rem 0; border-radius:8px; border:1px solid #ccc; min-height:100px;"></textarea>
            <button onclick="submitIssue()" class="btn btn-primary" style="width:100%; margin-top:0.5rem;">Submit Report</button>
        </div>
    `);
}

// Contact support action
function contactSupport() {
    showModal('Contact Suguna Support', `
        <div class="contact-modal">
            <p style="margin-bottom:1rem;">Get in touch with our support team:</p>
            <div style="display:flex; flex-direction:column; gap:0.75rem;">
                <a href="tel:1800-123-4567" class="btn btn-primary" style="text-decoration:none;">📞 Call: 1800-123-4567</a>
                <a href="mailto:support@sugunafoods.com" class="btn btn-secondary" style="text-decoration:none;">✉️ Email Support</a>
                <a href="https://www.sugunafoods.co.in" target="_blank" class="btn btn-outline" style="text-decoration:none;">🌐 Visit Website</a>
            </div>
        </div>
    `);
}

// Modal helper
function showModal(title, content) {
    const existing = document.querySelector('.modal-overlay');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button onclick="closeModal()" class="modal-close">✕</button>
            </div>
            <div class="modal-body">${content}</div>
        </div>
    `;
    
    modal.style.cssText = `
        position:fixed; top:0; left:0; width:100%; height:100%;
        background:rgba(0,0,0,0.5); display:flex; align-items:center;
        justify-content:center; z-index:10000; padding:1rem;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background:white; border-radius:16px; max-width:400px; width:100%;
        max-height:80vh; overflow-y:auto; animation:fadeInUp 0.3s ease;
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        display:flex; justify-content:space-between; align-items:center;
        padding:1rem 1.25rem; border-bottom:1px solid #eee;
    `;
    
    const modalClose = modal.querySelector('.modal-close');
    modalClose.style.cssText = `
        background:none; border:none; font-size:1.25rem; cursor:pointer;
        color:#666; padding:0; width:32px; height:32px; border-radius:50%;
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = 'padding:1.25rem;';
    
    document.body.appendChild(modal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();
}

function submitRating(stars) {
    closeModal();
    showToast('Thank you for your rating! ⭐'.repeat(stars < 3 ? 1 : 1));
}

function submitIssue() {
    closeModal();
    showToast('Your report has been submitted. We will get back to you soon.');
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position:fixed; bottom:2rem; left:50%; transform:translateX(-50%);
        background:#1B5E20; color:white; padding:1rem 1.5rem; border-radius:50px;
        font-size:0.875rem; font-weight:500; z-index:10001; max-width:90%;
        text-align:center; animation:fadeInUp 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}
