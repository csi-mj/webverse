# Vue.js Basics - Interactive App

Welcome to your first Vue.js project! You'll learn the fundamentals of Vue.js by building an interactive web application with reactive data binding, components, and dynamic content.

## Getting Started

1. **Open the project**: Open the `index.html` file in your web browser
   - **Recommended**: Use Live Server extension in VS Code for automatic refresh
   - **Alternative**: Simply double-click `index.html` to open in your default browser

2. **Install Vue DevTools**: Install the Vue DevTools browser extension
   - [Chrome Extension](https://chrome.google.com/webstore/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
   - [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## Your Tasks

Look for **TODO comments** throughout the HTML, JavaScript, and CSS files. These are your assignments!

### HTML Tasks (`index.html`)
- [ ] Change the default message displayed in the heading
- [ ] Initialize the 'name' property in app.js
- [ ] Add at least 3 items to the items array
- [ ] Customize the counter button component
- [ ] Add another section with a new Vue feature

### JavaScript Tasks (`app.js`)
- [ ] Change the welcome message text
- [ ] Add starter items to the items array (e.g., ["Pizza", "Movies", "Coding"])
- [ ] Initialize the name property with a default value
- [ ] Customize the counter button text and behavior
- [ ] Add methods to the Vue app (addItem, clearList)
- [ ] Add computed properties (itemCount)
- [ ] Create a new component (greeting-card)

### CSS Tasks (`style.css`)
- [ ] Change the background color and font family
- [ ] Style the input field (colors, padding, border)
- [ ] Customize list item styling (colors, spacing, icons)
- [ ] Style the button (colors, size, hover effects)
- [ ] Add your own custom styles and animations

## Learning Objectives

By completing this project, you will learn:
- **Reactive Data Binding**: Using `{{ }}` interpolation and `v-model`
- **List Rendering**: Using `v-for` to display arrays
- **Component System**: Creating and using Vue components
- **Event Handling**: Using `@click` and other event listeners
- **Vue Instance**: Understanding the Vue app structure
- **Template Syntax**: Vue's declarative rendering

## Vue.js Concepts Covered

### 1. Data Binding
```javascript
// In app.js
data() {
    return {
        message: "Hello Vue!"
    }
}
```
```html
<!-- In template -->
<h1>{{ message }}</h1>
```

### 2. Two-Way Data Binding
```html
<input v-model="name" />
<p>Hello, {{ name }}!</p>
```

### 3. List Rendering
```html
<li v-for="(item, index) in items" :key="index">
    {{ item }}
</li>
```

### 4. Components
```javascript
app.component("my-component", {
    data() {
        return { count: 0 }
    },
    template: `<button @click="count++">{{ count }}</button>`
});
```

### 5. Event Handling
```html
<button @click="doSomething">Click me</button>
```

## Vue.js Features to Explore

### Methods
```javascript
methods: {
    addItem() {
        this.items.push("New item");
    }
}
```

### Computed Properties
```javascript
computed: {
    itemCount() {
        return this.items.length;
    }
}
```

### Conditional Rendering
```html
<p v-if="name">Hello, {{ name }}!</p>
<p v-else>Please enter your name</p>
```

## Tips for Success

1. **Use Vue DevTools**: Install the browser extension to inspect your Vue app
2. **Check the Console**: Look for Vue warnings and errors in the browser console
3. **Start Small**: Complete one TODO at a time and test immediately
4. **Read the Docs**: Vue.js has excellent documentation at [vuejs.org](https://vuejs.org/)
5. **Experiment**: Try different Vue directives and see what happens

## Common Vue.js Directives

- `v-model` - Two-way data binding for form inputs
- `v-for` - Render lists of elements
- `v-if` / `v-else` - Conditional rendering
- `v-show` - Toggle element visibility
- `@click` - Handle click events (shorthand for `v-on:click`)
- `:key` - Provide unique keys for list items (shorthand for `v-bind:key`)

## Debugging Tips

- **Vue DevTools**: Use the Vue tab in browser dev tools to inspect component data
- **Console Errors**: Vue provides helpful error messages in the console
- **Template Syntax**: Make sure you're using `{{ }}` for text interpolation
- **Reactivity**: Remember that Vue automatically updates the DOM when data changes

## Project Structure

```
html-css-basics/
├── index.html      # Main HTML template with Vue directives
├── app.js          # Vue app configuration and components
├── style.css       # Styling for the Vue app
└── README.md       # This file with instructions
```

## Next Steps

Once you've completed all the TODOs, try these challenges:
- Add a todo list with add/remove functionality
- Create a simple calculator component
- Build a color picker with reactive styling
- Add form validation
- Create a simple shopping cart
- Implement local storage to persist data

## Resources

- [Vue.js Official Guide](https://vuejs.org/guide/)
- [Vue.js API Reference](https://vuejs.org/api/)
- [Vue.js Examples](https://vuejs.org/examples/)
- [Vue Mastery (Free Courses)](https://www.vuemastery.com/)
- [Vue School](https://vueschool.io/)

Happy coding with Vue.js! 🚀💚
