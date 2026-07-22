import { Link } from "react-router-dom";
function Navbar(){
    return(
        
        <ul>
            
            <li><Link to="/counter">Home</Link></li>
            <li><Link to="/first">About</Link></li>
            <li>Contact</li>
        </ul>
        
        
    )
}
export default Navbar;