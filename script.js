// S&P Digital Hub - Interactivity & Logic Script

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileBtn && mobileNav) {
        mobileBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
            // Toggle hamburger icon animation if needed
            const isOpen = mobileNav.classList.contains('open');
            mobileBtn.innerHTML = isOpen 
                ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
                : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        });
        
        // Close menu on link click
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                mobileBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
            });
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(7, 11, 19, 0.9)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.padding = '18px 0';
            navbar.style.backgroundColor = 'rgba(7, 11, 19, 0.75)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after animation triggers
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- Commission Calculator ---
    const typeSelect = document.getElementById('transaction-type');
    const amountInput = document.getElementById('amount-input');
    const resBase = document.getElementById('res-base');
    const resFee = document.getElementById('res-fee');
    const resTotal = document.getElementById('res-total');
    const totalLabel = document.getElementById('total-label');
    const whatsappBtn = document.getElementById('btn-calc-whatsapp');

    // Partner Number (Pradeep Dixit handles general cash banking transactions)
    const bankingPartnerNumber = '918859171525'; 

    function formatCurrency(val) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2
        }).format(val);
    }

    function calculateCommission() {
        if (!amountInput || !typeSelect) return;

        let amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount < 0) {
            amount = 0;
        }

        const txType = typeSelect.value;
        const fee = amount * 0.01; // Flat 1% commission
        
        let total = 0;
        let labelText = '';

        if (txType === 'withdrawal') {
            total = amount - fee;
            labelText = 'Final Cash Payout to You:';
        } else {
            total = amount + fee;
            labelText = 'Total Cash Required from You:';
        }

        // Update UI Text
        resBase.textContent = formatCurrency(amount);
        resFee.textContent = formatCurrency(fee);
        resTotal.textContent = formatCurrency(total);
        totalLabel.textContent = labelText;

        // Update WhatsApp message link
        const operationName = txType === 'withdrawal' ? 'Withdrawal' : 'Deposit';
        const formattedAmount = formatCurrency(amount);
        const formattedFee = formatCurrency(fee);
        const formattedTotal = formatCurrency(total);

        let waText = `Hi Pradeep, I want to perform a banking cash ${operationName} at your Tappal office.%0A%0A`;
        waText += `*Details:*%0A`;
        waText += `- Amount: ${formattedAmount}%0A`;
        waText += `- Commission (1%): ${formattedFee}%0A`;
        waText += `- ${txType === 'withdrawal' ? 'Cash to receive' : 'Cash to deposit'}: ${formattedTotal}%0A%0A`;
        waText += `Please let me know if I can visit now.`;

        whatsappBtn.href = `https://wa.me/${bankingPartnerNumber}?text=${waText}`;
    }

    // Attach Calculator Events
    if (amountInput && typeSelect) {
        amountInput.addEventListener('input', calculateCommission);
        typeSelect.addEventListener('change', calculateCommission);
        // Run initial calculation
        calculateCommission();
    }
});
