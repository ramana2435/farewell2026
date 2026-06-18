# ❤️ Farewell Memories - MCA 2024-2026 ❤️

A beautiful, emotional, premium-quality farewell memory website for MCA 2024-2026 seniors from Guru Nanak University, made with ❤️ by MCA 2025-2027 juniors.

## 🚀 Quick Start

1. **Open the website**: Simply open `index.html` in your web browser
2. **Host on GitHub Pages**: Upload this folder to a GitHub repository and enable GitHub Pages

## 📁 Folder Structure

```
FAREwell memories/
├── index.html          # Main HTML file
├── style.css           # Premium CSS styles
├── script.js           # Interactive JavaScript
├── README.md           # This file
└── assets/
    ├── images/         # Add your photos here
    ├── videos/         # Add your videos here
    └── music/          # Add background music here
```

## 🎨 Customization Guide

### 1. Add Your Photos

Place your photos in the `assets/images/` folder:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`
- `photo5.jpg`

**Supported formats**: JPG, PNG, GIF, WebP

### 2. Add Your Videos

Place your videos in the `assets/videos/` folder:
- `video1.mp4`
- `video2.mp4`
- `video3.mp4`

**Supported formats**: MP4, WebM

### 3. Add Background Music

Place your music in the `assets/music/` folder:
- `background.mp3`

**Supported formats**: MP3, WAV

### 4. Update Google Drive Links

In `index.html`, find the memory cards section and replace the placeholder URLs:

```html
<a href="https://drive.google.com/YOUR_PHOTOS_LINK" target="_blank" class="memory-link">View Photos →</a>
<a href="https://drive.google.com/YOUR_VIDEOS_LINK" target="_blank" class="memory-link">Watch Videos →</a>
<a href="https://drive.google.com/YOUR_FUNNY_MOMENTS_LINK" target="_blank" class="memory-link">Relive Fun →</a>
<a href="https://drive.google.com/YOUR_VOICE_MESSAGES_LINK" target="_blank" class="memory-link">Listen Now →</a>
<a href="https://drive.google.com/YOUR_WISHES_LINK" target="_blank" class="memory-link">Read Wishes →</a>
```

### 5. Update Google Form Link

In `index.html`, find the guest book section and replace the Google Form URL:

```html
<a href="https://docs.google.com/forms/YOUR_FORM_ID" target="_blank" class="guestbook-btn">
    <span>Leave a Message ❤️</span>
</a>
```

### 6. Update Random Memory Images

In `script.js`, update the `randomImages` array with your image URLs:

```javascript
const randomImages = [
    'assets/images/memory1.jpg',
    'assets/images/memory2.jpg',
    'assets/images/memory3.jpg',
    // Add more images...
];
```

## ✨ Features

- 🌟 **Animated Starry Background** - Beautiful night sky with twinkling stars
- 💕 **Floating Hearts** - Romantic floating heart animations
- 🎆 **Shooting Stars** - Occasional shooting star effects
- 📸 **Photo Slideshow** - Auto-sliding gallery with zoom effects
- 🎥 **Video Section** - Embedded video players with hover effects
- 🎵 **Background Music Player** - Floating music player with volume control
- 💬 **Quote Carousel** - Rotating inspirational quotes
- 📊 **Memory Counter** - Animated statistics display
- 💌 **Secret Message** - Hidden message with reveal animation
- 🎲 **Random Memory Generator** - Surprise memory feature
- 📝 **Guest Book** - Google Form integration
- 🎨 **Glassmorphism Design** - Modern glass-effect cards
- 📱 **Mobile Responsive** - Optimized for all devices
- ⚡ **Smooth Animations** - Premium transitions and effects
- 🔝 **Back to Top Button** - Easy navigation
- 💡 **Cursor Glow Effect** - Interactive mouse trail
- 🖼️ **Photo Lightbox** - Fullscreen image viewing
- 🎊 **Confetti Animation** - Celebration effect at the end

## 🌐 Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to repository Settings > Pages
4. Select "main" branch as source
5. Click Save
6. Your website will be live at `https://yourusername.github.io/repository-name`

## 📱 QR Code Generation

1. Deploy your website to GitHub Pages
2. Use a QR code generator (like qr-code-generator.com)
3. Enter your GitHub Pages URL
4. Download and share the QR code

## 🎨 Color Customization

Edit the CSS variables in `style.css` to change the color scheme:

```css
:root {
    --primary-dark: #0a0a1a;
    --primary-blue: #1a1a3e;
    --primary-purple: #2d1b4e;
    --accent-blue: #4a90e2;
    --accent-purple: #9b59b6;
    --accent-pink: #e91e63;
    /* Add your custom colors */
}
```

## 🔧 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 📝 Notes

- All images, videos, and music files should be optimized for web
- Recommended image size: 1920x1080px or smaller
- Recommended video format: MP4 with H.264 codec
- Background music will only play after user interaction (browser policy)

## ❤️ Credits

Made with ❤️ by MCA 2025-2027 Juniors
Guru Nanak University

## 📄 License

This project is created for educational and sentimental purposes.

---

**Enjoy the memories! ❤️**
