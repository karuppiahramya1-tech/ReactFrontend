// import logo from './logo.svg';
// import './App.css';
// import First from './First.js';
// import Second from './Second.js';
// import Parent from './Parent.js';
// import Page from './pages/Page.js';

// function App() {
//   return (
//     <div>
//       <First/>
//       <Second/>
//       <Parent/>
//       <Page/>

//     </div>
//   );
 
// }
 
// export default App;

// const fruits=["Apple","Banana","Orange"];
// function App(){
//   return (
//     <div>
//       {
//         fruits.map((fruit)=>(
//         <p key={fruit}>{fruit}</p>
//       ))}
//     </div>
//   );
// }
// export default App;


// import { useInsertionEffect } from "react";
// import Counter from "./Counter";

// function App() {
//     return (
//         <div>
//             <Counter />
//         </div>
//     );
// }

// export default App;


// import Colorchange from "./Colorchange";

// function App() {
//     return (
//         <div>
//             <Colorchange />
//         </div>
//     );
// }

// export default App;


// import { useInsertionEffect } from "react";
// import CharCount from "./CharCount";

// function App() {
//     return (
//         <div>
//             <CharCount />
//         </div>
//     );
// }

// export default App;

// import HomePage from "./pages/HomePage";

// function App() {
//   return <HomePage />;
// }

// export default App;


import MyCounter from './Counter'
import {Add} from './Math'
import First from'./First'
import Navbar  from './Navbar';
import { Routes,Route } from 'react-router-dom';
function App(){
  return(
    <>
    <Navbar/>
      <Routes>
        <Route path='/counter' element={<MyCounter/>}/>
        <Route path='/first' element={<First/>}/>

        <Route path='*' element={<h1>Incorrect Route</h1>}/>


      </Routes>
    </>
  );
}
export default App;
