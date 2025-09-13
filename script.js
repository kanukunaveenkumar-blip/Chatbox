document.addEventListener('DOMContentLoaded', function() {
    const chatbox = document.getElementById('chatbox');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    let campusData = {};

    // Load campus data
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            campusData = data;
            addMessage('bot', 'Hello! I\'m your campus information assistant. Ask me about schedules, facilities, dining, library services, or administrative procedures.');
        })
        .catch(error => {
            console.error('Error loading campus data:', error);
            addMessage('bot', 'Sorry, I couldn\'t load the campus information. Please try again later.');
        });

    // Send message on button click or Enter key
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = userInput.value.trim();
        if (message) {
            addMessage('user', message);
            userInput.value = '';
            processMessage(message);
        }
    }

    function addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.textContent = text;
        chatbox.appendChild(messageDiv);
        chatbox.scrollTop = chatbox.scrollHeight;
    }

    function processMessage(message) {
        const lowerMessage = message.toLowerCase();
        let response = '';

        // Simple keyword-based matching for conversational AI simulation
        if (lowerMessage.includes('schedule') || lowerMessage.includes('class') || lowerMessage.includes('exam')) {
            if (lowerMessage.includes('class')) {
                response = campusData.schedules.class_schedule;
            } else if (lowerMessage.includes('exam')) {
                response = campusData.schedules.exam_schedule;
            } else if (lowerMessage.includes('office')) {
                response = campusData.schedules.office_hours;
            } else {
                response = 'I can help with class schedules, exam schedules, and office hours. What specifically would you like to know?';
            }
        } else if (lowerMessage.includes('facility') || lowerMessage.includes('gym') || lowerMessage.includes('library') || lowerMessage.includes('parking')) {
            if (lowerMessage.includes('gym')) {
                response = campusData.facilities.gym;
            } else if (lowerMessage.includes('library')) {
                response = campusData.facilities.library;
            } else if (lowerMessage.includes('parking')) {
                response = campusData.facilities.parking;
            } else {
                response = 'Our facilities include the gym, library, and parking. Which one interests you?';
            }
        } else if (lowerMessage.includes('dining') || lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('cafeteria')) {
            if (lowerMessage.includes('cafeteria')) {
                response = campusData.dining.cafeteria;
            } else if (lowerMessage.includes('court') || lowerMessage.includes('food court')) {
                response = campusData.dining.food_court;
            } else if (lowerMessage.includes('vending')) {
                response = campusData.dining.vending_machines;
            } else {
                response = 'We have a cafeteria, food court, and vending machines. What dining option are you asking about?';
            }
        } else if (lowerMessage.includes('library') && (lowerMessage.includes('service') || lowerMessage.includes('borrow') || lowerMessage.includes('research') || lowerMessage.includes('online'))) {
            if (lowerMessage.includes('borrow')) {
                response = campusData.library_services.borrowing;
            } else if (lowerMessage.includes('research') || lowerMessage.includes('help')) {
                response = campusData.library_services.research_help;
            } else if (lowerMessage.includes('online')) {
                response = campusData.library_services.online_resources;
            } else {
                response = 'Library services include borrowing, research help, and online resources. How can I assist?';
            }
        } else if (lowerMessage.includes('admin') || lowerMessage.includes('procedure') || lowerMessage.includes('registration') || lowerMessage.includes('transcript') || lowerMessage.includes('aid') || lowerMessage.includes('graduation')) {
            if (lowerMessage.includes('registration') || lowerMessage.includes('register')) {
                response = campusData.administrative_procedures.registration;
            } else if (lowerMessage.includes('transcript')) {
                response = campusData.administrative_procedures.transcripts;
            } else if (lowerMessage.includes('aid') || lowerMessage.includes('financial')) {
                response = campusData.administrative_procedures.financial_aid;
            } else if (lowerMessage.includes('graduation') || lowerMessage.includes('graduate')) {
                response = campusData.administrative_procedures.graduation;
            } else {
                response = 'Administrative procedures cover registration, transcripts, financial aid, and graduation. What do you need help with?';
            }
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            response = 'Hello! How can I help you with campus information today?';
        } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            response = 'You\'re welcome! Is there anything else I can assist you with?';
        } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
            response = 'Goodbye! Have a great day on campus.';
        } else {
            response = 'I\'m here to help with campus information on schedules, facilities, dining, library services, and administrative procedures. Could you please rephrase your question?';
        }

        // Simulate typing delay for more natural conversation
        setTimeout(() => {
            addMessage('bot', response);
        }, 500 + Math.random() * 1000);
    }
});
