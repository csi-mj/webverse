// Vue.js Basics - Interactive App

// Create Vue application
const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            message: "Welcome to Vue.js!",
            name: "", // TODO: Initialize with a default name if you want
            items: [] // TODO: Add some starter items like ["Pizza", "Movies", "Coding"]
        }
    },
    // TODO: Add methods object here
    // methods: {
    //     addItem() {
    //         // Add functionality to add new items to the list
    //     },
    //     clearList() {
    //         // Add functionality to clear all items
    //     }
    // },
    
    // TODO: Add computed properties
    // computed: {
    //     itemCount() {
    //         return this.items.length;
    //     }
    // }
});

// Register a global component for the counter button
app.component("counter-button", {
    data() {
        return {
            count: 0
        };
    },
    template: `
        <button @click="count++">
            You clicked me {{ count }} times
        </button>
        <!-- TODO: Change button text to something else -->
        <!-- TODO: Add styling classes or change the click behavior -->
    `
});

// TODO: Create another component
// Example: A greeting component that takes props
// app.component("greeting-card", {
//     props: ["username"],
//     template: `
//         <div class="greeting-card">
//             <h3>Hello, {{ username }}!</h3>
//             <p>Welcome to our Vue.js app!</p>
//         </div>
//     `
// });

// TODO: Add more components or global properties
// Example: Add a global property or filter

// Mount the app to the #app element
app.mount("#app");

// TODO: Experiment with Vue DevTools in the browser
// Install Vue DevTools browser extension to inspect your Vue app!
