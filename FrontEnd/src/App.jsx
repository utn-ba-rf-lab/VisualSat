import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Footer from './components/Footer/Footer'
import HomePage from './Pages/HomePage/HomePage'
import SatellitesAllImages from "./Pages/SatellitesAllImages/SatellitesAllImages";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"
import Header from "./components/Header/Header";
import { PasadasProvider } from "./Context/PasadasContext";

function App() {

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <PasadasProvider>
        <Header/>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/sat/:satellitename" element={<SatellitesAllImages/>}/>
        </Routes>
        <Footer/>
      </PasadasProvider>
    </BrowserRouter>
  )
}

export default App
