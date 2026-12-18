import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Alphabet from './pages/alphabets/Alphabets.jsx'
import Numbers from './pages/numbers/Numbers.jsx'
import Colours from './pages/colours/Colours.jsx'
import Animals from './pages/animals/Animals.jsx'
import Shapes from './pages/shapes/Shapes.jsx'
import Fruits from './pages/fruits/Fruits.jsx'
import Vegetables from "./pages/vegetables/Vegetables.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alphabets" element={<Alphabet />} />
        <Route path="/numbers" element={<Numbers />} />
        <Route path="/colours" element={<Colours />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/shapes" element={<Shapes />} />
        <Route path="/fruits" element={<Fruits />} />
        <Route path="/vegetables" element={<Vegetables />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
