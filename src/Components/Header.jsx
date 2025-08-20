import Home from "../pages/Home";
import { navItems } from "./Data";
import { Routes, Route, Link } from 'react-router-dom';
import About from "../pages/About";
import Team from "../pages/Team";
import News from "../pages/News";
import Contact from "../pages/Contact";


function Header() {
    return (
        <>
            <section className="bg-white sticky top-0 z-50 shadow-md">
                <div className="container mx-auto py-3 ">
                    <div className="flex justify-between">
                        <h1 className=" tracking-widest text-3xl text-[#4D93D4] font-semibold font-raleway"><Link to={'/'}>REMAIN</Link></h1>
                        <ul className="flex justify gap-9">
                            {navItems.map(a =>
                                <li className="text-xl text-[#4D93D4] font-raleway hover:text-black" key={a}> <Link to={`/${a.toLowerCase()}`}>{a}</Link></li>
                            )}
                        </ul>
                    </div>
                </div>
            </section>

            <Routes>
                <Route path='/' element={<Home/>} />
                <Route path="/about" element={<About />} />
                <Route path="/team" element={<Team />} />
                <Route path="/news" element={<News />} />
                <Route path="/contact" element={<Contact />} />

            </Routes>
        </>
    )
}

export default Header