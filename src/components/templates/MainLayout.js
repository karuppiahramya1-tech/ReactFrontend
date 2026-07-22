import Header from "../organisms/Header"; 
import ThemePanel from "../organisms/ThemePanel";
 import Content from "../organisms/Content"; 
 import Footer from "../organisms/Footer"; 
 function MainLayout({ theme, toggleTheme }) { 
    return ( <> <Header theme={theme} /> <ThemePanel theme={theme} toggleTheme={toggleTheme} /> <Content theme={theme} /> <Footer theme={theme} /> </> ); 
} 
export default MainLayout; 