function Content({ theme }) 
{ const style = { backgroundColor: theme === "Light" ? "white" : "black", color: theme === "Light" ? "black" : "white", padding: "20px", marginTop: "20px" }; 
return ( 
<div style={style}> 
<h2>Content Area</h2> 
<p>{theme} Theme Active</p> </div> ); 
} 
export default Content; 