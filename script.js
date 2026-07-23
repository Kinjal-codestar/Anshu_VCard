// 1. Loader Logic
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader && loader.style.visibility !== 'hidden') {
        loader.style.opacity = '0';
        setTimeout(() => { loader.style.visibility = 'hidden'; }, 600);
    }
}
document.addEventListener('DOMContentLoaded', hideLoader);
window.addEventListener('load', hideLoader);
setTimeout(hideLoader, 2500);

// 2. Scroll Reveal & Number Counter
const revealElements = document.querySelectorAll('.scroll-reveal');
let countersAnimated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if(entry.target.classList.contains('stats-container') && !countersAnimated) {
                runCounters();
                countersAnimated = true;
            }
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

function runCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// 3. Desktop Cursor Glow
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow && window.matchMedia("(min-width: 768px)").matches) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// 4. Share Logic
const shareBtn = document.getElementById('shareBtn');
if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
        const shareData = {
            title: 'The Photo Genic - Photographer & Cinematographer Team',
            text: 'Capturing Cinematic & Magical Moments. Book your shoot today!',
            url: window.location.href
        };
        if (navigator.share) {
            try { await navigator.share(shareData); } catch (err) { console.log(err); }
        } else {
            navigator.clipboard.writeText(shareData.url).then(() => showToast("Profile link copied!"));
        }
    });
}

// Toast Function
function showToast(message) {
    const toast = document.getElementById("toast");
    if (toast) {
        toast.innerText = message || "Copied!";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    }
}

// 5. Ripple Effect
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
        let x = e.clientX - e.target.getBoundingClientRect().left;
        let y = e.clientY - e.target.getBoundingClientRect().top;
        let ripplespan = document.createElement('span');
        ripplespan.classList.add('ripple-effect');
        ripplespan.style.left = x + 'px';
        ripplespan.style.top = y + 'px';
        this.appendChild(ripplespan);
        setTimeout(() => ripplespan.remove(), 600);
    });
});

// 6. Download vCard
const downloadVcard = document.getElementById('downloadVcard');
if (downloadVcard) {
    downloadVcard.addEventListener('click', () => {
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:The Photo Genic\nORG:The Photo Genic Team\nTITLE:Professional Photographer & Cinematographer\nTEL;TYPE=WORK,VOICE:+919735866237\nEMAIL:thephotogenic27@gmail.com\nURL:${window.location.href}\nEND:VCARD`;
        const blob = new Blob([vcard], { type: "text/vcard" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'The_Photo_Genic.vcf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        showToast("Contact Saved!");
    });
}

// 7. QR Code Modal
const qrBtn = document.getElementById('qrBtn');
const qrModal = document.getElementById('qrModal');
const closeModal = document.querySelector('.close-modal');
if (qrBtn && qrModal) {
    qrBtn.addEventListener('click', () => qrModal.style.display = 'flex');
    if (closeModal) closeModal.addEventListener('click', () => qrModal.style.display = 'none');
    window.addEventListener('click', (e) => { if (e.target === qrModal) qrModal.style.display = 'none'; });
}

// 8. Client Reviews Logic (Display & Approval via WhatsApp)
document.addEventListener("DOMContentLoaded", () => {
    const reviewForm = document.getElementById('reviewForm');
    const reviewsTrack = document.getElementById('reviewsTrack');
    const successModal = document.getElementById('successModal');

    // These are the accepted/hard-coded reviews showing on the site.
    // When you approve a review on WhatsApp, simply add it to this list in the code!
    const activeReviews = [
        { name: "Rahul S.", rating: 5, text: "Phenomenal work! They made our wedding look like a movie." },
        { name: "Sneha & Amit", rating: 5, text: "Super professional and the cinematic shots were mind-blowing." },
        { name: "Priya D.", rating: 4, text: "Great attention to detail. The portraits came out stunning." },
        { name: "Karan V.", rating: 5, text: "Best photography team! Highly recommend for pre-weddings." }
    ];

    function loadReviews() {
        if(!reviewsTrack) return;
        reviewsTrack.innerHTML = ''; 
        
        const generateReviewHTML = (review) => {
            const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            return `
                <div class="review-slide">
                    <div class="review-header">
                        <span class="reviewer-name"><i class="fas fa-user-circle"></i> ${review.name}</span>
                        <span class="review-stars">${stars}</span>
                    </div>
                    <p class="review-text">"${review.text}"</p>
                </div>
            `;
        };

        // Render twice for seamless continuous scrolling
        activeReviews.forEach(review => reviewsTrack.innerHTML += generateReviewHTML(review));
        activeReviews.forEach(review => reviewsTrack.innerHTML += generateReviewHTML(review));
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reviewerName').value;
            const rating = parseInt(document.getElementById('reviewRating').value);
            const text = document.getElementById('reviewText').value;

            // Trigger Custom Success Animation
            successModal.style.display = 'flex';

            // Wait for animation to finish, then redirect to WhatsApp
            setTimeout(() => {
                successModal.style.display = 'none';
                
                // Formats a message to your number requesting approval
                const waMessage = `Hi Anshu!%0A%0A*New Review Request for Website*:%0A*Name*: ${name}%0A*Rating*: ${rating} Stars%0A*Review*: ${text}%0A%0AIf you like this, add it to your website!`;
                
                // Your approval phone number here:
                window.open(`https://wa.me/916297418445?text=${waMessage}`, '_blank');
                
                reviewForm.reset();
            }, 2500); // Gives 2.5 seconds for the checkmark animation to play
        });
    }

    loadReviews();
});
