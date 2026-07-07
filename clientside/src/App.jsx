import Home from './Components/Home'
import Register from './Components/Register'
import Feedback from './Components/Feedback'
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"



function App(){
  return(
    
    <section className="app">

      <Router>

        <nav>

          <ul>

            <Link to="/" className="link" >Home</Link>

            <Link to="/Register" className="link" >Register</Link>

            <Link to="/Feedback" className="link" >Feedback</Link>
            
          </ul>

        </nav>

        <Routes>

          <Route path="/" element={<Home />}/>

          <Route path="/Register" element={<Register />}/>

          <Route path="/Feedback" element={<Feedback />}/>

          <Route path="*" element={<h1>404 Error!!</h1>} />

        </Routes>

        <footer>

          <p> &copy 2026 DBlog. All right Reserved </p>

        </footer>

      </Router>

    </section>

  
    
  )
}


export default App