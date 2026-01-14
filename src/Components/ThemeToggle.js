const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <button
      className="theme-btn"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};

export default ThemeToggle;
