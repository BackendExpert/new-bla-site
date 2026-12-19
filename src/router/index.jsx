import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home/Home'
import PageNotFoud from '../components/errors/PageNotFoud'
import About from '../pages/About/About'
import Software from '../pages/softwares/Software'
import JKCSS from '../pages/softwares/JKCSS'
import CoconutDB from '../pages/softwares/CoconutDB'
import Research from '../pages/reseaches/Research'
import OpenSource from '../pages/opensource/OpenSource'
import Contact from '../pages/Contact/Contact'
import Terms from '../pages/Terms'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import Academy from '../pages/balAcademy/Academy'
import BalAI from '../pages/BalAI/BalAI'
import Website from '../layouts/WebSite'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Website />} >
                    <Route path='*' element={<PageNotFoud /> } />
                    <Route index element={<Home /> } />

                    <Route path='about' element={<About /> } />
                    <Route path='research' element={<Research /> } />
                    <Route path='open-source' element={<OpenSource /> } />
                    <Route path='software' element={<Software /> } />
                    <Route path='jkcss' element={<JKCSS /> } />
                    <Route path='coconutdb' element={<CoconutDB />} />
                    
                    <Route path='contact' element={<Contact /> } />

                    <Route path='bal-academy' element={<Academy /> } />
                    <Route path='bal-ai' element={<BalAI /> } />

                    <Route path='privacy-policy' element={<PrivacyPolicy /> } />
                    <Route path='terms' element={<Terms /> } />

                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
