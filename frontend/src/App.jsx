import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Apply from './pages/Apply'
import About from './pages/About'
import WhatsAppButton from "./components/WhatsAppButton";
import Success from './pages/Success'
function App(){return(<BrowserRouter><WhatsAppButton /><Routes><Route path="/" element={<Landing/>}/><Route path="/apply" element={<Apply/>}/><Route path="/success" element={<Success/>}/><Route path="/about" element={<About/>}/></Routes></BrowserRouter>)}
export default App
