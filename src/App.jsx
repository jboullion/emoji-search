import { useState, useEffect } from "react";
import { emojiData } from "./emojiData";
import "./App.css";

function App() {
  // State management
  const [emojis, setEmojis] = useState([]);
  const [filteredEmojis, setFilteredEmojis] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState("all");
  const [theme, setTheme] = useState("light");
  const [copiedEmoji, setCopiedEmoji] = useState(null);

  // Sample emoji data - in production this would be imported from a JSON file
  useEffect(() => {
    const sampleEmojis = emojiData;
    setEmojis(sampleEmojis);
    setFilteredEmojis(sampleEmojis);
  }, []);

  // Filter emojis based on search and category
  useEffect(() => {
    let results = emojis;

    // Filter by search term
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      results = results.filter(
        (emoji) =>
          emoji.name.toLowerCase().includes(lowerSearch) ||
          emoji.keywords.some((keyword) =>
            keyword.toLowerCase().includes(lowerSearch)
          ) ||
          emoji.category.toLowerCase().includes(lowerSearch)
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      results = results.filter((emoji) => emoji.category === selectedCategory);
    }

    // Filter by subcategory
    if (selectedSubCategory !== "all") {
      results = results.filter(
        (emoji) => emoji.subcategory === selectedSubCategory
      );
    }

    setFilteredEmojis(results);
  }, [searchTerm, selectedCategory, selectedSubCategory, emojis]);

  // Get unique categories
  const categories = ["all", ...new Set(emojis.map((e) => e.category))];
  const subCategories = [
    "all",
    ...new Set(
      emojis
        .filter(
          (e) => selectedCategory === "all" || e.category === selectedCategory
        )
        .map((e) => e.subcategory)
    ),
  ];

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Copy emoji to clipboard
  const copyEmoji = async (emoji) => {
    try {
      await navigator.clipboard.writeText(emoji.emoji);
      setCopiedEmoji(emoji.emoji);
      setTimeout(() => setCopiedEmoji(null), 2000);
    } catch (err) {
      console.error("Failed to copy emoji:", err);
    }
  };

  return (
    <div className={`app ${theme}`}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-emoji">😀</span>
            <h1>Emoji Search</h1>
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Filters Section */}
        <div className="filters">
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="category-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSelectedSubCategory("all");
            }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "Category" : cat}
              </option>
            ))}
          </select>

          <select
            className="category-select"
            value={selectedSubCategory}
            onChange={(e) => setSelectedSubCategory(e.target.value)}
          >
            {subCategories.map((subCat) => (
              <option key={subCat} value={subCat}>
                {subCat === "all" ? "Sub Category" : subCat}
              </option>
            ))}
          </select>
        </div>

        {/* Copy Notification */}
        {copiedEmoji && (
          <div className="copy-notification">
            Copied {copiedEmoji} to clipboard!
          </div>
        )}

        {/* Emoji Grid */}
        <div className="content-wrapper">
          <div className="emoji-grid">
            {filteredEmojis.length > 0 ? (
              filteredEmojis.map((emoji, index) => (
                <div
                  key={index}
                  className="emoji-card"
                  onClick={() => copyEmoji(emoji)}
                >
                  <div className="emoji-display">{emoji.emoji}</div>
                  <div className="emoji-name">{emoji.name}</div>
                  <div className="emoji-unicode">{emoji.unicode}</div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No emojis found</p>
                <p className="no-results-hint">
                  Try a different search term or category
                </p>
              </div>
            )}
          </div>

          {/* Ad Space */}
          <div className="ad-space">
            <p>Ad Space</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>@2025 Emoji Search</p>
      </footer>
    </div>
  );
}

export default App;
