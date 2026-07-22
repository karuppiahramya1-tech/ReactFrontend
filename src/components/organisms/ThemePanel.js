import Button from "../atoms/Button"; 
import ThemeLabel from "../molecules/ThemeLabel"; 
function ThemePanel({ theme, toggleTheme }) 
    { 
        return ( <> <ThemeLabel theme={theme} /> 
        <Button text="Toggle Theme" onClick={toggleTheme} /> 
        </> );
    } 
export default ThemePanel;