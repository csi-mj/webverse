# JavaScript Basics - Interactive Web Page

Welcome to your first JavaScript project! You'll learn the fundamentals of JavaScript by creating an interactive web page with buttons, dynamic content, and user interactions.

## Getting Started

1. **Open the project**: Open the `index.html` file in your web browser
   - **Recommended**: Use Live Server extension in VS Code for automatic refresh
   - **Alternative**: Simply double-click `index.html` to open in your default browser

2. **Open Developer Tools**: Press F12 (or right-click → Inspect) to see the browser console
   - This is where you'll see JavaScript errors and can test code

## Your Tasks

Look for **TODO comments** throughout the HTML, CSS, and JavaScript files. These are your assignments!

### HTML Tasks (`index.html`)
- [ ] Add a second button with `id="alertBtn"` that will show an alert
- [ ] Add an input field where users can type their name
- [ ] Add a div with `id="output"` to display dynamic content

### CSS Tasks (`style.css`)
- [ ] Change the background color of the body
- [ ] Customize button styles (colors, padding, hover effects)
- [ ] Style the input field and output div
- [ ] Add your own creative styles!

### JavaScript Tasks (`script.js`)
- [ ] Add an event listener to make the "Click Me" button change the paragraph text
- [ ] Make the alert button show a popup message
- [ ] Create a function that displays the current time
- [ ] Add functionality to greet users when they enter their name
- [ ] Create a random background color changer
- [ ] Add a click counter that tracks button clicks

## Learning Objectives

By completing this project, you will learn:
- **DOM Manipulation**: Selecting and modifying HTML elements
- **Event Handling**: Responding to user clicks and keyboard input
- **Functions**: Creating reusable blocks of code
- **Variables**: Storing and using data
- **Arrays**: Working with lists of data
- **Conditional Logic**: Making decisions in code

## JavaScript Concepts Covered

### 1. Selecting Elements
```javascript
const button = document.getElementById("myButton");
const paragraph = document.querySelector("p");
```

### 2. Event Listeners
```javascript
button.addEventListener("click", function() {
    // Code runs when button is clicked
});
```

### 3. Changing Content
```javascript
paragraph.textContent = "New text content";
paragraph.innerHTML = "<strong>Bold text</strong>";
```

### 4. Getting User Input
```javascript
const userInput = document.getElementById("nameInput").value;
```

## Tips for Success

1. **Use the Console**: Check the browser console (F12) for errors
2. **Test Frequently**: Make small changes and test immediately
3. **Read Error Messages**: They often tell you exactly what's wrong
4. **Experiment**: Try different values and see what happens
5. **Comment Your Code**: Use `//` to add notes about what your code does

## Common JavaScript Methods You'll Use

- `document.getElementById()` - Select an element by its ID
- `addEventListener()` - Listen for user interactions
- `textContent` - Change the text inside an element
- `value` - Get text from an input field
- `Math.random()` - Generate random numbers
- `alert()` - Show a popup message

## Debugging Tips

- **Console.log()**: Use `console.log("Hello")` to print messages to the console
- **Check Spelling**: JavaScript is case-sensitive (`getElementById` not `getElementByID`)
- **Check IDs**: Make sure your HTML IDs match what you're selecting in JavaScript

## Next Steps

Once you've completed all the TODOs, try these challenges:
- Add more interactive elements (sliders, checkboxes)
- Create a simple calculator
- Build a color picker
- Add animations with CSS transitions
- Make a simple game (like rock-paper-scissors)

## Resources

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [W3Schools JavaScript Tutorial](https://www.w3schools.com/js/)
- [JavaScript.info](https://javascript.info/)
- [FreeCodeCamp JavaScript Course](https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/)

Happy coding! 🚀✨
