import { useEffect, useState } from "react"
import {Menu, X, MessageCircle} from "lucide-react"
import {siteConfig} from "../data/siteData"
import '../styles/NavBar.css'

export function NavBar() {
    const [isScrolled, setScrolled] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const links = [
        { name: 'Início', href: '#hero' },  
        { name: 'Soluções', href: '#solucoes' },
        { name: 'Projetos', href: '#projetos' },
        { name: 'A Inovalar', href: '#sobre' },
    ];

    return (
        <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#inicio" aria-label="Inovalar"><img src="src\assets\inovalar logo.png" alt="Inovalar" className="logo" /></a>

                <nav className={`nav-links ${isMobileOpen ? 'open' : ''}`}>
                    {
                        links.map(link => (
                            <a key={link.name}href={link.href} onClick={() => setIsMobileOpen(false)}>
                                {link.name}
                            </a>
                        ))
                    }

                    <a href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`} target="_blank" rel="noreferrer" className="nav-cta">
                        <MessageCircle size={18} />
                        Orçamento
                    </a>
                </nav>

                <button className="mobile-toggle" onClick={() => setIsMobileOpen(!isMobileOpen)} aria-label="Toggle menu">
                    {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    )
}