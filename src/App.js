import logo from './logo.svg';
// import './App.css';
import Navbar from './components/Navbar.js';
import TextForm from './components/TextForm.js';

function App() {
  return (
    // <>
    // <h1>vamsi krish neelam</h1>
    // <h1>heading1</h1>
    // <h2>heading2</h2>
    // <h3>heading3</h3>
    // <h4>heading4</h4>
    // <h5>heading5</h5>
    // <h6>heading6</h6>
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://www.youtube.com/watch?v=hnVOvvbQrwA&list=PLu0W_9lII9agx66oZnT6IyhcMIbUMNMdt&index=2"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React With vamsi
    //     </a>
    //   </header>
    // </div>
    // </> jsx fragment

    // <div className='vamsi'>krish</div>

    // <>
    // <nav>
    //   <li>Home</li>
    //   <li>About</li>
    //   <li>Contact</li>
    //   <h1>hello {name}</h1>
    //   <div>
    //   </div>
    // </nav>
    // </>





    // class - 5
    // add the bootstrap nav bar
//     <> 
//     <nav className = "navbar navbar-expand-lg bg-body-tertiary">
//   <div className = "container-fluid">
//     <a className = "navbar-brand" href="/">textutils</a>
//     <button className = "navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//       <span className = "navbar-toggler-icon"></span>
//     </button>
//     <div className = "collapse navbar-collapse" id="navbarSupportedContent">
//       <ul className = "navbar-nav me-auto mb-2 mb-lg-0">
//         <li className = "nav-item">
//           <a className = "nav-link active" aria-current="page" href="/">Home</a>
//         </li>
//         <li className = "nav-item">
//           <a className = "nav-link" href="/">About</a>
//         </li>

//         {
//         /* <li className = "nav-item dropdown">
//           <a className = "nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//             Dropdown
//           </a>
//           <ul className = "dropdown-menu">
//             <li><a className = "dropdown-item" href="/">Action</a></li>
//             <li><a className = "dropdown-item" href="/">Another action</a></li>
//             <li><hr className = "dropdown-divider"/></li>
//             <li><a className = "dropdown-item" href="/">Something else here</a></li>
//           </ul>
//         </li>
//         <li className = "nav-item">
//           <a className = "nav-link disabled" aria-disabled="true">Disabled</a>
//         </li> */
//         }
//       </ul>
//       <form className = "d-flex" role="search">
//         <input className = "form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
//         <button className = "btn btn-outline-success" type="submit">Search</button>
//       </form>
//     </div>
//   </div>
// </nav>
<>
{/* <Navbar title = "Textutils2" aboutText = "about textutils" home = "home textutils"/> 
<Navbar />   */}
<div className = "container my-5">
<TextForm heading = "Enter the text to analyze below"/>
</div>

</>
);
}


export default App;