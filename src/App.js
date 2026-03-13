import React from 'react'
import { Routes, Route, } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Mentions from './pages/Mentions';
import Portfolio from './pages/Portfolio';
import Header from './Components/Header';
import "bootstrap/dist/js/bootstrap.min.js";
import Footer from './Components/Footer';
import { Container } from 'react-bootstrap';
const App = () => {
  return (
    <div className='App'>
      <Container>
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Contact" element={<Contact />}></Route>
          <Route path="/Portfolio" element={<Portfolio />}></Route>
          <Route path="/Mentions" element={<Mentions />}></Route>
          <Route path="/Services" element={<Services />}></Route>
        </Routes>
        <Footer />
      </Container>

    </div>
  )
}


export default App