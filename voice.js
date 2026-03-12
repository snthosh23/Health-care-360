// Voice Control Implementation for LifeGuards 360
const voiceBtn = document.getElementById('activateVoice');
const voiceStatus = document.getElementById('voice-status');

if (voiceBtn && 'webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    voiceBtn.addEventListener('click', () => {
        recognition.start();
        voiceStatus.style.display = 'block';
        voiceStatus.innerText = 'Listening... Say "Book Doctor" or "Emergency"';
    });

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        voiceStatus.innerText = `You said: "${command}"`;

        setTimeout(() => {
            voiceStatus.style.display = 'none';
        }, 3000);

        handleCommand(command);
    };

    recognition.onerror = (event) => {
        voiceStatus.innerText = 'Error recognizing speech.';
        setTimeout(() => {
            voiceStatus.style.display = 'none';
        }, 2000);
    };

    recognition.onend = () => {
        setTimeout(() => {
            voiceStatus.style.display = 'none';
        }, 3000);
    };
} else if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
        alert("Speech Recognition is not supported in your browser. Please try Chrome.");
    });
}

function speak(text) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    synth.speak(utterance);
}

function handleCommand(command) {
    if (command.includes('book doctor') || command.includes('find doctor') || command.includes('appointment')) {
        speak("Taking you to the doctor booking page.");
        if (window.location.pathname.includes('dashboards')) {
            window.location.href = 'doctors.html';
        } else {
            window.location.href = 'dashboards/doctors.html';
        }
    } else if (command.includes('home') || command.includes('main menu') || command.includes('dashboard')) {
        speak("Navigating to the main dashboard.");
        if (window.location.pathname.includes('dashboards')) {
            window.location.href = '../index.html';
        } else {
            window.location.href = 'index.html';
        }
    } else if (command.includes('emergency') || command.includes('help') || command.includes('danger')) {
        speak("Emergency SOS sent. Dispatching help immediately.");
        document.getElementById('emergencyBtn')?.click();
    } else if (command.includes('dispatch') || command.includes('location') || command.includes('track') || command.includes('ambulance') || command.includes('map')) {
        speak("Displaying live GPS tracking for emergency services.");
        setTimeout(() => {
            if (window.location.pathname.includes('dashboards')) {
                window.location.href = 'emergency_monitor.html';
            } else {
                window.location.href = 'dashboards/emergency_monitor.html';
            }
        }, 1500);
    } else if (command.includes('message') || command.includes('family') || command.includes('notify') || command.includes('sms') || command.includes('whatsapp')) {
        // Extract phone number and email dynamically
        let phone = '8807217210';
        let email = 'santhoshmass252@gmail.com';

        // Clean any spaces since the voice API often formats digits like "8 8 0 7 2 1 7 2 1 0"
        const phoneCleaned = command.replace(/\s+/g, '');
        // Match exactly 10 digits in a row from the cleaned string
        const phoneMatch = phoneCleaned.match(/\d{10}/);
        if (phoneMatch) phone = phoneMatch[0];

        // simple regex to find email (note voice APIs sometimes replace @ with 'at')
        let emailNormalized = command.replace(/ at /g, '@');
        const emailMatch = emailNormalized.match(/\b[A-Za-z0-9._%+-]+(@| at )[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/);
        if (emailMatch) email = emailMatch[0].replace(/ /g, '').replace('at', '@');

        // Check if user specifically asked for WhatsApp
        if (command.includes('whatsapp')) {
            speak(`Opening WhatsApp to send emergency alert to phone number ending in ${phone.substring(6)}.`);

            // WhatsApp API format requires country code, assume +91 for India if not specified
            const waPhone = phone.length === 10 ? `91${phone}` : phone;
            const emergencyMsg = encodeURIComponent(`🚨 URGENT EMERGENCY SOS 🚨\nSanthosh requires immediate assistance! Live ambulance dispatch tracking active.`);

            setTimeout(() => {
                window.open(`https://wa.me/${waPhone}?text=${emergencyMsg}`, '_blank');
            }, 1500);
        } else {
            speak("Sending emergency alert to registered family members.");
            fetch('http://localhost:5000/api/emergency/notify_family', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: phone, email: email, patient_name: 'Santhosh' })
            })
                .then(response => response.json())
                .then(data => setTimeout(() => speak("Emergency message successfully delivered."), 2000))
                .catch(() => setTimeout(() => speak("Failed to send notification. Please try again."), 2000));
        }
    } else if (command.includes('heart') || command.includes('vitals') || command.includes('health') || command.includes('pulse')) {
        speak("Taking you to the IoT vitals monitoring page.");
        if (window.location.pathname.includes('dashboards')) {
            window.location.href = 'iot_monitor.html';
        } else {
            window.location.href = 'dashboards/iot_monitor.html';
        }
    } else {
        speak("Command not recognized. Try saying 'book doctor', 'emergency', 'notify family' or 'home'.");
    }
}
