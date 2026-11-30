
import { createContext, useContext, useState, useEffect } from "react";

const ThemeProvider = createContext(null);

function ThemeContext({ children }) {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    };

    return (
        <ThemeProvider.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeProvider.Provider>
    );
}

export default ThemeContext;

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
    return useContext(ThemeProvider);
}
