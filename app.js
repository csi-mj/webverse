// Firebase Guestbook - Plain JavaScript

// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { 
    getFirestore, 
    collection, 
    addDoc, 
    onSnapshot, 
    orderBy, 
    query,
    serverTimestamp 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// TODO: Replace with your Firebase project configuration
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
    // TODO: Paste your Firebase config here
    // Example:
    // apiKey: "your-api-key",
    // authDomain: "your-project.firebaseapp.com",
    // projectId: "your-project-id",
    // storageBucket: "your-project.appspot.com",
    // messagingSenderId: "123456789",
    // appId: "your-app-id"
};

// Initialize Firebase
// TODO: Uncomment these lines after adding your config above
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// Get HTML elements
const nameInput = document.getElementById('nameInput');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesList = document.getElementById('messagesList');

// Add a new message to Firestore
async function addMessage() {
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    
    // Check if both fields have content
    if (!name || !message) {
        alert('Please fill in both your name and message!');
        return;
    }
    
    try {
        // TODO: Uncomment this section after setting up Firebase
        // await addDoc(collection(db, 'messages'), {
        //     name: name,
        //     message: message,
        //     timestamp: serverTimestamp()
        // });
        
        // Clear the input fields
        nameInput.value = '';
        messageInput.value = '';
        
        console.log('TODO: Set up Firebase to save messages');
    } catch (error) {
        console.error('Error adding message:', error);
        alert('Error sending message. Please try again.');
    }
}

// Listen for new messages in real-time
function listenForMessages() {
    // TODO: Uncomment this section after setting up Firebase
    // const q = query(collection(db, 'messages'), orderBy('timestamp', 'desc'));
    // 
    // onSnapshot(q, (snapshot) => {
    //     messagesList.innerHTML = '';
    //     
    //     if (snapshot.empty) {
    //         messagesList.innerHTML = '<p class="no-messages">No messages yet. Be the first!</p>';
    //         return;
    //     }
    //     
    //     snapshot.forEach((doc) => {
    //         const data = doc.data();
    //         displayMessage(data.name, data.message, data.timestamp);
    //     });
    // });
    
    console.log('TODO: Set up Firebase to listen for messages');
    messagesList.innerHTML = '<p class="no-messages">Set up Firebase to see messages here!</p>';
}

// Display a message on the page
function displayMessage(name, message, timestamp) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    
    // TODO: Add timestamp display
    let timeString = '';
    if (timestamp) {
        const date = timestamp.toDate();
        timeString = date.toLocaleString();
    }
    
    messageDiv.innerHTML = `
        <div class="message-header">
            <strong>${escapeHtml(name)}</strong>
            <span class="time">${timeString}</span>
        </div>
        <div class="message-text">${escapeHtml(message)}</div>
    `;
    
    messagesList.appendChild(messageDiv);
}

// Prevent XSS attacks by escaping HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Set up event listeners
sendButton.addEventListener('click', addMessage);

// Allow Enter key to send message
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addMessage();
    }
});

// Start listening for messages when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('Guestbook loaded!');
    listenForMessages();
});

// TODO: Try these challenges:
// 1. Add a character counter for the message input
// 2. Add a "Clear All" button (advanced)
// 3. Add emoji reactions to messages (advanced)
// 4. Change the background color when a new message arrives
