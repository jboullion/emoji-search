# Agents Guide for Emoji Search Project

## Project Overview

This is an Emoji Search web application built with React and CSS. The application allows users to browse, search, and filter emojis, then copy them to their clipboard with a single click.

## Tech Stack

- **React** - UI framework
- **CSS** - Styling (no frameworks)
- **JavaScript (ES6+)** - Application logic
- **Vite/CRA** - Build tool

## Core Features

1. **Emoji Display Grid** - Shows emojis in a responsive grid layout
2. **Search Functionality** - Real-time search by emoji name or keywords
3. **Category Filtering** - Filter by main category and subcategory
4. **Copy to Clipboard** - Click any emoji to copy it
5. **Theme Toggle** - Light/dark mode support

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Top navigation with logo and theme toggle
│   ├── SearchBar.jsx   # Search input component
│   ├── CategoryFilter.jsx  # Category dropdown filters
│   ├── EmojiCard.jsx   # Individual emoji display card
│   └── EmojiGrid.jsx   # Grid container for emoji cards
├── data/
│   └── emojis.json     # Emoji data source
├── styles/
│   ├── App.css         # Global styles
│   └── components.css  # Component-specific styles
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Key Components

### App.jsx

- Main application container
- Manages global state (search term, selected categories, theme)
- Coordinates data flow between components

### EmojiCard.jsx

- Displays individual emoji with name and unicode
- Handles click-to-copy functionality
- Shows copy confirmation feedback

### SearchBar.jsx

- Text input for searching emojis
- Real-time filtering as user types

### CategoryFilter.jsx

- Dropdown selectors for category and subcategory
- Updates filtered results based on selection

## Data Structure

Emoji objects should contain:

```javascript
{
  emoji: "😀",
  name: "Grinning Face",
  category: "Smileys & Emotion",
  subcategory: "face-smiling",
  unicode: "U+1F600",
  keywords: ["smile", "happy", "grin"]
}
```

## Development Guidelines

### When Adding New Features

1. Start by describing the feature in plain language
2. Identify which component(s) need modification
3. Consider state management implications
4. Test copy-to-clipboard functionality across browsers

### When Fixing Bugs

1. Describe the bug behavior clearly
2. Identify the component or function causing the issue
3. Provide steps to reproduce
4. Test fix in multiple scenarios

### State Management

- Use React hooks (useState, useEffect) for component state
- Keep filtering logic in App.jsx for centralized control
- Pass data down via props, callbacks up via props

### Styling Approach

- Use CSS custom properties for theming
- Mobile-first responsive design
- Keep component styles modular and reusable

## Common Tasks

### Adding a New Emoji Category

1. Update emoji data with new category
2. Ensure CategoryFilter component displays new option
3. Test filtering with new category

### Modifying Search Algorithm

- Search logic should check: name, keywords, category
- Case-insensitive matching
- Consider partial matches for better UX

### Updating Theme

- Modify CSS custom properties in root
- Ensure sufficient contrast for accessibility
- Test all components in both themes

## Testing Checklist

- [ ] Search returns correct results
- [ ] Category filters work independently and together
- [ ] Click-to-copy works on all emoji cards
- [ ] Copy confirmation displays properly
- [ ] Theme toggle persists and applies globally
- [ ] Responsive layout works on mobile/tablet/desktop
- [ ] No console errors
- [ ] Performance is smooth with full emoji list

## Known Limitations

- Browser clipboard API requires HTTPS in production
- Some older browsers may not support all emojis
- Large emoji datasets may require pagination or virtual scrolling

## Future Enhancements

- Favorites/recent emojis
- Keyboard navigation
- Emoji skin tone variations
- Search history
- Share emoji combinations

## Working with AI Assistants

When prompting for help:

- Reference this file for context
- Specify which component needs work
- Describe desired behavior clearly
- Ask for incremental changes rather than large rewrites
- Request explanations for complex logic

## Resources

- Emoji data source: [Full Emoji List](https://unicode.org/emoji/charts/full-emoji-list.html)
- React docs: https://react.dev
- Clipboard API: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API
