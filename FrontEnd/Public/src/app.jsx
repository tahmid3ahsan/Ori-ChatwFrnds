import './App.css'
import Landing from "./pages/landing"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './pages/landing.jsx'
import Chat from './pages/chat.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/app' element={<Chat/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;