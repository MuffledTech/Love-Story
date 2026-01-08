🎄 Christmas & New Year Gift Website for My Girlfriend 🎁

This is a special website I created for my amazing girlfriend for Christmas and New Year 2024.

Features:
1. Beautiful Home Page with Christmas theme
2. Memory Gallery - To showcase our special moments
3. Interactive Heart Page - Click to reveal a love letter
4. Date Proposal Page - Asking her out on a special date
5. Music Player - Romantic background music
6. Confetti Effects - For celebrations
7. Snowfall Animation - Christmas atmosphere

How to Use:
1. Open index.html in any modern web browser
2. Click the music button to toggle background music
3. Navigate through pages using the top menu
4. Click on the heart to reveal the special message
5. View memories in the gallery
6. Respond to the date proposal

Customization:
- Replace placeholder images with your actual photos
- Change dates and messages in the JavaScript file
- Modify colors in the CSS files
- Add more memories to the gallery

Technical Details:
- Built with HTML5, CSS3, and Vanilla JavaScript
- Responsive design for all devices
- No external dependencies except Font Awesome
- Clean and well-commented code

To add your own images:
1. Place your images in the assets/images folder
2. Update the memories array in main.js
3. Replace image-placeholder divs with actual <img> tags

Made with love for my beautiful girlfriend ❤️

// File: scripts/image-upload-helper.js
/*
How to add your actual photos:

1. Create a folder called "our-memories" in the assets folder
2. Name your photos: memory1.jpg, memory2.jpg, etc.
3. Replace the image-placeholder code with actual images:

In the initGallery() function, replace:
    <div class="image-placeholder">
        <i class="fas fa-heart"></i>
        <p>Memory ${memory.id}</p>
        <p>${memory.title}</p>
    </div>

With:
    <img src="assets/our-memories/memory${memory.id}.jpg" alt="${memory.title}">

4. For the modal, replace the image-placeholder-large similarly.

Note: Make sure your images are optimized for web (max 1MB each)
*/