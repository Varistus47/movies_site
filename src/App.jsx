
import './css/app.css'
import MovieCard from './components/moviecard'
import Navbar from './components/navbar';
import Favourite from './pages/favourites';
import Home from './pages/home';
import { Routes, Route } from "react-router-dom"

function App() {
  const movienumber = 1;


  return (
    <div>
      <Navbar/>
      <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favourites" element={<Favourite />} />
      </Routes>
    </main>
    </div>
    
  )
}


// function Test({ display }) {
//   return (
//     <div>
//       <p>{display}</p>
//     </div>
//   )
// }
export default App
