import { useState } from "react";
import Users from "./Pages/Users";
import ThemeToggle from "./Components/ThemeToggle";
import FormValidation from "./Components/FormValidation";
import Accordion from "./Components/Accordion";
import ProfileCard from "./Components/ProfileCard";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app ${theme}`}>
      <ThemeToggle theme={theme} setTheme={setTheme} />

      <h1>User Directory</h1>
      <Users />

      <hr />
      <Accordion />

      <hr />
    </div>
  );
}

export default App;
