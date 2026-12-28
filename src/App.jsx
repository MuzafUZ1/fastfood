import './App.css';
import Headers from './assets/header/Header.jsx';
import Nav from './assets/navbar/Navbar.jsx';
import Shopmenu from './assets/Shopmenu/Smartwiev.jsx'
function App() {
  return (
    <div className="App">
      <div className='container'>
        <Headers/>
        <Nav/>
        <Shopmenu/>

      </div>
    </div>
  );
}

export default App;
