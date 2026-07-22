import { useState } from "react";
import MainLayout from "../components/templates/MainLayout";

function HomePage() {
  const [theme, setTheme] = useState("Light");

  function toggleTheme() {
    if (theme === "Light") {
      setTheme("Dark");
    } else {
      setTheme("Light");
    }
  }

  return (
    <MainLayout theme={theme} toggleTheme={toggleTheme} />
  );
}

export default HomePage;