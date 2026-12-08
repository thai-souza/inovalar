import { ArrowRight } from "lucide-react";
import { heroData, siteConfig } from "../data/siteData";
import '../styles/Hero.css'

export function Hero() {
    return (
        <section>
            <div className="hero-image-wrapper">
                <img src={heroData.imageUrl} alt="Instalação de forro profissional" className="hero-image" />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content container">

                <div className="hero-main">
                    <h1 className="hero-title">
                        Seu espaço.<br/>
                        <span className="text-red">Nossa</span> especialidade.
                    </h1>
                
                
                    <div className="hero-text-block">
                        <p className="hero-desc">{heroData.description}</p>
                        <p className="hero-region">{siteConfig.region}</p>
                    </div>

                    <div className="hero-actions">
                        <a href={`https://wa.me/${siteConfig.whatsapp.number}`} target="_blank" rel="noreferrer" className="btn-primary">
                        {heroData.ctaPrimary} <ArrowRight size={20} />
                        </a>
                        <a href="#projetos" className="btn-secondary">{heroData.ctaSecondary}</a>
                    </div>
                </div>
            </div>
        </section>
    )
}