import './App.css'
import Analtica from './component/Analtica'
import Kassa from './component/Kassa'
import YangiTovar from './component/YangiTovar'
import Ombor from './component/Ombor'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

function App() {
  return (
                      <BrowserRouter>
      <header>
          
          <NavLink to="/">Kassa</NavLink>
          
          <NavLink to="/ombor">Ombor</NavLink>
                                                                   
          <NavLink to="/Yangi">Yangi Tovar</NavLink>

          <NavLink to="/Analtica">Analitika</NavLink>
      </header>
      <Routes>
        <Route path="/" element={<Kassa />} />
        <Route path="/ombor" element={<Ombor />} />
        <Route path="/Yangi" element={<YangiTovar />} />
        <Route path="/Analtica" element={<Analtica />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App