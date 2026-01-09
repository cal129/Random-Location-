// Main JavaScript File

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // Initialize your application
    init();
});

// Initialize function
function init() {
    console.log('Application initialized');
    
    // Add your initialization code here
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Add your event listeners here
    
    // Example: Log clicks on the header
    const header = document.querySelector('header');
    if (header) {
        header.addEventListener('click', function() {
            console.log('Header clicked!');
        });
    }
}

// Utility functions
function $(selector) {
    return document.querySelector(selector);
}

function $$(selector) {
    return document.querySelectorAll(selector);
}
