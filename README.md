# LinkList - Developer Portfolio Links Page

A beautiful, modern link-in-bio style portfolio page built with vanilla JavaScript. Perfect for developers who want a clean, customizable page to showcase their social links, skills, and professional information.

## ✨ Features

- 🎨 **Modern UI/UX Design** - Clean, responsive interface with smooth animations
- 🌓 **Dark/Light Theme** - Theme toggle with persistent preferences
- 📱 **Fully Responsive** - Works seamlessly on all devices
- ⚡ **Fast & Lightweight** - No heavy frameworks, pure vanilla JS
- 🎯 **JSON-Driven** - Easy content management through `data/links.json`
- 🔗 **Social Links** - Display all your social media and professional links
- 💼 **Skills Showcase** - Highlight your technical skills
- 📄 **Resume Download** - Direct link to your resume
- 🖼️ **Profile Section** - Avatar, bio, location, and availability status

## 🚀 Quick Start

### Option 1: Open Directly
Simply open `index.html` in your browser:
```powershell
start index.html
```

### Option 2: Python HTTP Server
```bash
python -m http.server 8000
# Or with py launcher
py -3 -m http.server 8000
```
Then visit: http://localhost:8000/

### Option 3: Node.js Server
```bash
npx http-server -p 8000
# Or
npx serve -l 5000
```

### Option 4: VS Code Live Server
1. Install the Live Server extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
LinkList/
├── index.html          # Main portfolio page
├── style.css           # Styling and themes
├── script.js           # Core functionality
├── README.md           # Documentation
├── assests/            # Images and assets
│   └── profile.png     # Profile avatar
├── data/
│   └── links.json      # Content configuration
└── v2/                 # Alternative version
    ├── index.html
    └── style.css
```

## ⚙️ Customization

### 1. Update Your Information
Edit `data/links.json` to personalize your page:

```json
{
  "profile": {
    "name": "Your Name",
    "tagline": "Your Title",
    "bio": "Your bio description",
    "avatar": "assests/profile.png",
    "location": "Your Location",
    "availability": "Available for projects",
    "resumeUrl": "path/to/resume.pdf"
  },
  "socialLinks": [
    {
      "id": "github",
      "title": "GitHub",
      "url": "https://github.com/yourusername",
      "icon": "fab fa-github",
      "description": "Check out my projects"
    }
  ],
  "skills": [
    "HTML", "CSS", "JavaScript", "React"
  ],
  "about": {
    "title": "About Me",
    "description": "Your detailed description..."
  }
}
```

### 2. Change Profile Picture
Replace `assests/profile.png` with your image (recommended: 400x400px)

### 3. Update Meta Tags
Edit SEO and Open Graph tags in `index.html`:
```html
<meta name="author" content="Your Name">
<meta name="description" content="Your description">
<meta property="og:title" content="Your Name | Portfolio">
```

### 4. Customize Colors & Theme
Modify CSS variables in `style.css`:
```css
:root[data-theme="light"] {
  --primary-color: #your-color;
  --background-color: #your-bg;
}
```

## 🎨 Features Details

### Theme Toggle
- Automatic system theme detection
- Manual toggle with persistence in localStorage
- Smooth transitions between themes

### Social Links
- Support for any Font Awesome icon
- Hover effects and animations
- External link indicators
- Customizable descriptions

### Skills Section
- Tag-based layout
- Auto-wrapping responsive grid
- Easy to add/remove skills

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid & Flexbox
- **JavaScript (ES6+)** - Dynamic content loading
- **Font Awesome 6** - Icon library
- **JSON** - Data configuration

## 📦 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Jigar Sable**
- GitHub: [@jigar-sable](https://github.com/jigar-sable)
- Repository: [LinkList](https://github.com/jigar-sable/LinkList)

## 🌟 Showcase

Currently featuring **Siddhesh Patil**'s portfolio as a demo:
- Full Stack Developer & UI/UX Enthusiast
- Visit the live demo to see it in action!

---

⭐ Found this useful? Give it a star!

Made with ❤️ by developers, for developers.
