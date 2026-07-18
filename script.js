// 1. Loader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.visibility = 'hidden';
    }, 600);
});

// 2. Intersection Observer for Scroll Reveal & Number Counter
const revealElements = document.querySelectorAll('.scroll-reveal');
let countersAnimated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Trigger Counter Animation once when Stats section is visible
            if(entry.target.classList.contains('stats-container') && !countersAnimated) {
                runCounters();
                countersAnimated = true;
            }
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

// Number Counter Animation Function
function runCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // lower is slower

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

// 3. Desktop Custom Cursor Glow
const cursorGlow = document.getElementById('cursor-glow');
if (window.matchMedia("(min-width: 768px)").matches) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// 4. Share Logic
const shareBtn = document.getElementById('shareBtn');
shareBtn.addEventListener('click', async () => {
    const shareData = {
        title: 'Anshu Sanpui - The Photo Genic',
        text: 'Capturing Cinematic & Magical Moments. Book your shoot today!',
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.log('Error sharing:', err);
        }
    } else {
        // Fallback
        navigator.clipboard.writeText(shareData.url).then(() => {
            showToast("Profile link copied!");
        });
    }
});

// Toast Function
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message || "Copied!";
    toast.classList.add("show");
    setTimeout(() => { toast.classList.remove("show"); }, 3000);
}

// 5. Ripple Effect
const ripples = document.querySelectorAll('.ripple');
ripples.forEach(btn => {
    btn.addEventListener('click', function(e) {
        let x = e.clientX - e.target.getBoundingClientRect().left;
        let y = e.clientY - e.target.getBoundingClientRect().top;
        
        let ripplespan = document.createElement('span');
        ripplespan.classList.add('ripple-effect');
        ripplespan.style.left = x + 'px';
        ripplespan.style.top = y + 'px';
        this.appendChild(ripplespan);
        
        setTimeout(() => { ripplespan.remove(); }, 600);
    });
});

// 6. Download vCard
document.getElementById('downloadVcard').addEventListener('click', () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Anshu Sanpui
ORG:The Photo Genic
TITLE:Professional Photographer
TEL;TYPE=WORK,VOICE:+919735866237
EMAIL: anshusanpui06@gmail.com
URL:${window.location.href}
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'Anshu_Sanpui_Photography.vcf';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    showToast("Contact Saved!");
});

// 7. QR Code Modal Logic
const qrBtn = document.getElementById('qrBtn');
const qrModal = document.getElementById('qrModal');
const closeModal = document.querySelector('.close-modal');

qrBtn.addEventListener('click', () => {
    qrModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    qrModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === qrModal) {
        qrModal.style.display = 'none';
    }
});
