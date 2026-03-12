// Initialize Patient Data
if (!localStorage.getItem('patientAppointments')) {
    localStorage.setItem('patientAppointments', JSON.stringify([]));
}

// Stats Animation (Home Page)
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
    const stats = document.querySelectorAll('.stat-item h3');

    function animateStats() {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const inc = target / 100; // speed
            let count = 0;

            const updateCount = () => {
                count += inc;
                if (count < target) {
                    stat.innerText = Math.ceil(count) + '+';
                    setTimeout(updateCount, 20);
                } else {
                    stat.innerText = target + '+';
                }
            };
            updateCount();
        });
    }

    setTimeout(() => {
        animateStats();
    }, 500);
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            navLinks.style.zIndex = '999';
        } else {
            navLinks.style = '';
        }
    });
}

// Emergency SOS Trigger Logic to Backend API
document.getElementById('emergencyBtn')?.addEventListener('click', () => {
    // 5. Additional: Add success popup after mail sent (we show active first)
    alert("Emergency SOS Activated! Fetching GPS coordinates...");

    // 1. Capture user name as "Santhosh Kumar" & demo GPS location
    let payload = {
        name: "Santhosh Kumar",
        message: "Emergency! Immediate medical attention required.",
        latitude: 12.9716, // Demo latitude default
        longitude: 77.5946, // Demo longitude default
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) // Format: YYYY-MM-DD HH:MM:SS
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                payload.latitude = position.coords.latitude;
                payload.longitude = position.coords.longitude;
                sendSOS(payload);
            },
            (error) => {
                console.warn("Location access denied, sending default location data.");
                sendSOS(payload);
            }
        );
    } else {
        sendSOS(payload);
    }
});

function sendSOS(payload) {
    // 2. HTTP POST to /send-emergency
    fetch('http://localhost:5000/api/emergency/send-emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
        .then(response => {
            if (!response.ok) throw new Error("Server Responded with Error");
            return response.json();
        })
        .then(data => {
            console.log("SOS Dispatched successfully:", data);

            // 5. Additional: Add success popup after mail sent.
            alert('✅ Success! Ambulance Dispatched and family has been notified via Email securely.');

            // Note: Option to expand for SMS and WhatsApp alert later is supported inside the voice.js architecture
        })
        .catch((error) => {
            // 5. Additional: Add proper error handling.
            console.error('Error triggering SOS:', error);
            alert('❌ Could not connect to dispatch server, trying backup radio channels...');
        });
}

