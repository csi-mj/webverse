# Firebase Guestbook - Beginner Workshop

A simple guestbook app where visitors can leave messages that appear in real-time using Firebase Firestore.

## 🚀 Quick Start

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter a project name (e.g., "my-guestbook")
4. Disable Google Analytics (not needed for this project)
5. Click "Create project"

### Step 2: Set up Firestore Database

1. In your Firebase project, click "Firestore Database" in the left menu
2. Click "Create database"
3. Choose "Start in test mode" (allows read/write for 30 days)
4. Select a location close to you
5. Click "Done"

### Step 3: Get Your Firebase Configuration

1. In Firebase Console, click the gear icon ⚙️ → "Project settings"
2. Scroll down to "Your apps" section
3. Click the web icon `</>`
4. Register your app with a nickname (e.g., "Guestbook Web")
5. **Copy the `firebaseConfig` object** - you'll need this!

### Step 4: Add Your Config to the Project

1. Open `app.js` in your text editor
2. Find the `firebaseConfig` object (around line 15)
3. **Replace the TODO comment with your actual Firebase config**
4. **Uncomment the Firebase initialization lines** (lines 29-30)
5. **Uncomment the Firebase functions** in `addMessage()` and `listenForMessages()`

### Step 5: Run Your App

1. Open `index.html` in Live Server (VS Code extension)
2. Or simply double-click `index.html` to open in your browser

## 📝 What You Need to Uncomment

After adding your Firebase config, uncomment these sections in `app.js`:

```javascript
// Lines 29-30: Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// In addMessage() function: Save to Firestore
await addDoc(collection(db, 'messages'), {
    name: name,
    message: message,
    timestamp: serverTimestamp()
});

// In listenForMessages() function: Listen for real-time updates
const q = query(collection(db, 'messages'), orderBy('timestamp', 'desc'));
onSnapshot(q, (snapshot) => {
    // ... rest of the code
});
```

## 🎨 TODO Challenges

Once your app is working, try these customizations:

### Easy TODOs
- [ ] Change the title from "Welcome to Our Guestbook!" to your team name
- [ ] Change the button text from "Send Message" to something fun
- [ ] Change the color scheme in `style.css`
- [ ] Add your own background color or pattern

### Medium TODOs
- [ ] Add a character counter for the message input
- [ ] Display timestamps in a nicer format (e.g., "2 minutes ago")
- [ ] Add a fade-in animation when new messages appear
- [ ] Add emoji support in messages

### Advanced TODOs
- [ ] Add a "Clear All Messages" button
- [ ] Add message reactions (like, heart, etc.)
- [ ] Add user avatars or profile pictures
- [ ] Add a dark mode toggle

## 🐛 Troubleshooting

### "Firebase is not defined" error
- Make sure you uncommented the Firebase initialization lines
- Check that your internet connection is working (Firebase loads from CDN)

### "Permission denied" error
- Make sure Firestore is in "test mode"
- Check that you copied the config correctly

### Messages not appearing
- Open browser Developer Tools (F12) and check the Console for errors
- Make sure you uncommented the Firebase functions
- Verify your Firebase config is correct

### App not loading
- Make sure you're using Live Server or a local server
- Check that all files are in the same folder

## 📁 File Structure

```
your-project/
├── index.html    # Main HTML page
├── app.js        # JavaScript with Firebase code
├── style.css     # Simple styling
└── README.md     # This file
```

## 🎉 How It Works

1. **HTML**: Simple form with name/message inputs and a send button
2. **JavaScript**: Uses Firebase SDK to save and listen for messages
3. **Firestore**: NoSQL database that stores messages and syncs in real-time
4. **CSS**: Clean, minimal styling that's easy to customize

## 📚 What You'll Learn

- How to set up a Firebase project
- How to use Firestore to save and retrieve data
- How to listen for real-time updates
- How to prevent XSS attacks with input sanitization
- How to create a responsive web app

## 🔗 Useful Links

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Getting Started](https://firebase.google.com/docs/firestore/quickstart)
- [Firebase Console](https://console.firebase.google.com)

---

**Need help?** Check the browser console (F12) for error messages, or ask your instructor!
