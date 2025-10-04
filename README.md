# 😀 Emoji Search

A simple, fast, and user-friendly emoji search and browsing application built with React and CSS. Find the perfect emoji quickly by searching or filtering by category!

## Features

✨ **Real-time Search** - Find emojis instantly as you type
🎯 **Category Filtering** - Browse by main category and subcategory
📋 **One-Click Copy** - Click any emoji to copy it to your clipboard
🎨 **Theme Toggle** - Switch between light and dark mode
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## Demo

![Emoji Search Demo](./demo-screenshot.png)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/emoji-search.git
cd emoji-search
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Searching for Emojis

Simply type in the search bar to find emojis by name or keyword. Results update in real-time!

### Filtering by Category

Use the category dropdown menus to narrow down emojis by their classification:

- **Category**: Main emoji categories (Smileys & Emotion, People & Body, etc.)
- **Sub Category**: More specific groupings within each category

### Copying Emojis

Click on any emoji card to instantly copy it to your clipboard. A confirmation message will appear to let you know it worked!

### Switching Themes

Click the theme toggle button in the header to switch between light and dark mode. Your preference is saved automatically.

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **CSS3** - Custom styling with CSS variables for theming
- **Vite** - Fast build tool and development server
- **Clipboard API** - Native browser API for copy functionality

## Project Structure

```
emoji-search/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   ├── data/           # Emoji data source
│   ├── styles/         # CSS stylesheets
│   ├── App.jsx         # Main application component
│   └── main.jsx        # Application entry point
├── agents.md           # AI assistant development guide
├── README.md           # This file
└── package.json        # Project dependencies
```

## Development

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Style

This project follows standard React conventions and uses functional components with hooks.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Roadmap

- [ ] Add favorites/recently used emojis
- [ ] Implement keyboard navigation
- [ ] Add emoji skin tone variations
- [ ] Export emoji collections
- [ ] Search history
- [ ] Emoji combinations and suggestions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: Copy-to-clipboard functionality requires HTTPS in production environments.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Emoji data from [Unicode Emoji Charts](https://unicode.org/emoji/charts/)
- Inspired by emoji picker interfaces across the web
- Built with ❤️ using "vibe coding" methodology

## Contact

Project Link: [https://github.com/yourusername/emoji-search](https://github.com/yourusername/emoji-search)

---

Made with React and vibes ✨
