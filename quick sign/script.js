
const colorPicker = document.getElementById("colorPicker");
const background = document.getElementById("background"); 
const fontSize = document.getElementById("fontSize"); 
const canvas = document.getElementById("myCanvas"); 
const clear = document.getElementById("clear");
const save = document.getElementById("save"); 
const retrieve = document.getElementById("retrieve");
const ctx = canvas.getContext('2d'); 


colorPicker.addEventListener('change', (e) => {
    ctx.strokeStyle = e.target.value; // Set the stroke color for drawing
    ctx.fillStyle = e.target.value; // Set the fill color for shapes
});

// Variables to track drawing state
let isDrawing = false; // Flag to indicate if the user is currently drawing
let lastX = 0; // Last X-coordinate of the mouse
let lastY = 0; // Last Y-coordinate of the mouse

// Event listener for mouse down to start drawing
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true; // Enable drawing mode
    lastX = e.offsetX; // Set the starting X-coordinate
    lastY = e.offsetY; // Set the starting Y-coordinate
});

// Event listener for mouse move to draw on the canvas
canvas.addEventListener('mousemove', (e) => {
    if (isDrawing) { // Only draw if the mouse is pressed
        ctx.beginPath(); // Start a new path
        ctx.moveTo(lastX, lastY); // Move to the last recorded position
        ctx.lineTo(e.offsetX, e.offsetY); // Draw a line to the current mouse position
        ctx.stroke(); // Render the line
        lastX = e.offsetX; // Update the last X-coordinate
        lastY = e.offsetY; // Update the last Y-coordinate
    }
});

// Event listener for mouse up to stop drawing
canvas.addEventListener('mouseup', () => {
    isDrawing = false; // Disable drawing mode
});

// Event listener for background color change
background.addEventListener('change', (e) => {
    ctx.fillStyle = e.target.value; // Set the fill color for the background
    ctx.fillRect(0, 0, 800, 500); // Fill the entire canvas with the selected color
});

// Event listener for font size change (line width)
fontSize.addEventListener("click", (e) => {
    ctx.lineWidth = e.target.value; // Set the line width for drawing
});

// Event listener for clearing the canvas
clear.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the entire canvas
});

// Event listener for saving the canvas content
save.addEventListener('click', (e) => {
    localStorage.setItem("content", canvas.toDataURL()); // Save the canvas content as a Base64 string in localStorage
    let link = document.createElement("a"); // Create a temporary anchor element
    link.download = "my-canvas-png"; // Set the download filename
    link.href = canvas.toDataURL(); // Set the href to the canvas content
    link.click(); // Trigger the download
});

// Event listener for retrieving saved canvas content
retrieve.addEventListener("click", (e) => {
    let savedData = localStorage.getItem("content"); // Get the saved canvas content from localStorage

    if (savedData) { // Check if there is saved content
        let image = new Image(); // Create a new image element
        image.src = savedData; // Set the image source to the saved content
        image.onload = () => { // Wait for the image to load
            ctx.drawImage(image, 0, 0); // Draw the image onto the canvas
        };
    }
});