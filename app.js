// Vue.js + Firebase Guestbook App - ES Module

// Import Firebase SDK modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { 
    getFirestore, 
    collection, 
    addDoc, 
    onSnapshot, 
    orderBy, 
    query,
    serverTimestamp,
    deleteDoc,
    doc,
    getDocs
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// TODO: Replace with your Firebase project configuration
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
    // TODO: Paste your Firebase config object here
    // Example:
    // apiKey: "your-api-key",
    // authDomain: "your-project.firebaseapp.com",
    // projectId: "your-project-id",
    // storageBucket: "your-project.appspot.com",
    // messagingSenderId: "123456789",
    // appId: "your-app-id"
};

// Initialize Firebase
// TODO: Uncomment the next two lines after adding your config
// const firebaseApp = initializeApp(firebaseConfig);
// const db = getFirestore(firebaseApp);

// Create Vue application
const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            title: "Vue.js + Firebase Guestbook",
            subtitle: "Leave a message and see real-time updates with Vue.js!",
            messages: [],
            newMessage: {
                name: '',
                message: ''
            },
            isLoading: false,
            isLoadingMessages: true,
            // TODO: Uncomment to enable search functionality
            // searchTerm: ''
        }
    },
    
    methods: {
        // TODO: Implement addMessage method to save to Firestore
        async addMessage() {
            if (!this.newMessage.name.trim() || !this.newMessage.message.trim()) {
                alert('Please fill in both name and message fields.');
                return;
            }
            
            this.isLoading = true;
            
            try {
                // TODO: Uncomment the following lines after setting up Firebase config
                // await addDoc(collection(db, 'messages'), {
                //     name: this.newMessage.name.trim(),
                //     message: this.newMessage.message.trim(),
                //     timestamp: serverTimestamp()
                // });
                // console.log('Message added successfully!');
                
                // Clear the form after successful submission
                this.newMessage.name = '';
                this.newMessage.message = '';
                
                console.log('TODO: Uncomment Firebase addDoc functionality above');
            } catch (error) {
                console.error('Error adding message: ', error);
                alert('Error sending message. Please try again.');
            } finally {
                this.isLoading = false;
            }
        },
        
        // TODO: Implement listenForMessages method for real-time updates
        listenForMessages() {
            // TODO: Uncomment the following lines after setting up Firebase config
            // const q = query(collection(db, 'messages'), orderBy('timestamp', 'desc'));
            // 
            // onSnapshot(q, (querySnapshot) => {
            //     this.messages = [];
            //     querySnapshot.forEach((doc) => {
            //         const data = doc.data();
            //         this.messages.push({
            //             id: doc.id,
            //             name: data.name,
            //             message: data.message,
            //             timestamp: data.timestamp
            //         });
            //     });
            //     this.isLoadingMessages = false;
            // }, (error) => {
            //     console.error('Error listening for messages: ', error);
            //     this.isLoadingMessages = false;
            // });
            
            console.log('TODO: Uncomment Firebase onSnapshot functionality above');
            this.isLoadingMessages = false; // Remove this line when implementing real Firebase
        },
        
        // Format timestamp for display
        formatTimestamp(timestamp) {
            if (!timestamp) return '';
            
            // TODO: Improve timestamp formatting
            try {
                const date = timestamp.toDate();
                return date.toLocaleString();
            } catch (error) {
                return '';
            }
        },
        
        // TODO: Add method to clear all messages (advanced)
        // async clearAllMessages() {
        //     if (!confirm('Are you sure you want to clear all messages?')) {
        //         return;
        //     }
        //     
        //     try {
        //         const q = query(collection(db, 'messages'));
        //         const querySnapshot = await getDocs(q);
        //         
        //         const deletePromises = [];
        //         querySnapshot.forEach((doc) => {
        //             deletePromises.push(deleteDoc(doc.ref));
        //         });
        //         
        //         await Promise.all(deletePromises);
        //         console.log('All messages cleared successfully!');
        //     } catch (error) {
        //         console.error('Error clearing messages: ', error);
        //         alert('Error clearing messages. Please try again.');
        //     }
        // },
        
        // TODO: Add method to delete individual message (advanced)
        // async deleteMessage(messageId) {
        //     if (!confirm('Are you sure you want to delete this message?')) {
        //         return;
        //     }
        //     
        //     try {
        //         await deleteDoc(doc(db, 'messages', messageId));
        //         console.log('Message deleted successfully!');
        //     } catch (error) {
        //         console.error('Error deleting message: ', error);
        //         alert('Error deleting message. Please try again.');
        //     }
        // }
    },
    
    // TODO: Add computed properties
    computed: {
        // TODO: Uncomment and add searchTerm to data() to enable message filtering
        // filteredMessages() {
        //     if (!this.searchTerm || this.searchTerm.trim() === '') {
        //         return this.messages;
        //     }
        //     const searchLower = this.searchTerm.toLowerCase();
        //     return this.messages.filter(message => 
        //         message.name.toLowerCase().includes(searchLower) ||
        //         message.message.toLowerCase().includes(searchLower)
        //     );
        // },
        
        // TODO: Uncomment to show message statistics
        // messageStats() {
        //     return {
        //         total: this.messages.length,
        //         today: this.messages.filter(msg => {
        //             if (!msg.timestamp) return false;
        //             const today = new Date();
        //             const msgDate = msg.timestamp.toDate();
        //             return msgDate.toDateString() === today.toDateString();
        //         }).length
        //     };
        // },
        
        // TODO: Uncomment to get unique message authors
        // uniqueAuthors() {
        //     const authors = new Set();
        //     this.messages.forEach(msg => authors.add(msg.name));
        //     return Array.from(authors);
        // }
    },
    
    // Initialize when Vue app is mounted
    mounted() {
        console.log('Vue.js + Firebase Guestbook loaded');
        
        // TODO: Call listenForMessages to start listening for real-time updates
        this.listenForMessages();
        
        console.log('TODO: Initialize Firebase and start listening for messages');
    }
});

// TODO: Add global components
// TODO: Uncomment to create a reusable message component
// app.component('message-item', {
//     props: ['message', 'canDelete'],
//     emits: ['delete-message'],
//     template: `
//         <li class="message-item">
//             <div class="message-header">
//                 <strong class="message-name">{{ message.name }}</strong>
//                 <span v-if="message.timestamp" class="message-time">
//                     {{ formatTimestamp(message.timestamp) }}
//                 </span>
//                 <button v-if="canDelete" @click="$emit('delete-message', message.id)" 
//                         class="delete-btn" title="Delete message">
//                     ×
//                 </button>
//             </div>
//             <div class="message-content">{{ message.message }}</div>
//         </li>
//     `,
//     methods: {
//         formatTimestamp(timestamp) {
//             if (!timestamp) return '';
//             try {
//                 const date = timestamp.toDate();
//                 const now = new Date();
//                 const diffMs = now - date;
//                 const diffMins = Math.floor(diffMs / 60000);
//                 const diffHours = Math.floor(diffMs / 3600000);
//                 const diffDays = Math.floor(diffMs / 86400000);
//                 
//                 if (diffMins < 1) return 'Just now';
//                 if (diffMins < 60) return `${diffMins}m ago`;
//                 if (diffHours < 24) return `${diffHours}h ago`;
//                 if (diffDays < 7) return `${diffDays}d ago`;
//                 return date.toLocaleDateString();
//             } catch (error) {
//                 return '';
//             }
//         }
//     }
// });

// TODO: Uncomment to create a message stats component
// app.component('message-stats', {
//     props: ['stats'],
//     template: `
//         <div class="message-stats">
//             <div class="stat-item">
//                 <span class="stat-number">{{ stats.total }}</span>
//                 <span class="stat-label">Total Messages</span>
//             </div>
//             <div class="stat-item">
//                 <span class="stat-number">{{ stats.today }}</span>
//                 <span class="stat-label">Today</span>
//             </div>
//         </div>
//     `
// });

// Mount the Vue app
const vueApp = app.mount('#app');

// TODO: Add error handling for offline scenarios
// TODO: Add input validation with Vue.js reactivity
// TODO: Add loading states and transitions
// TODO: Add message reactions with Vue components
// TODO: Add user authentication integration
