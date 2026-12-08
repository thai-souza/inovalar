import { URL, IMG } from "../config";  

export default function Hero () {
    <section id="inicio" className="hero" style={{ backgroundImage: `linear-gradient(90deg,#111 15%,rgba(17,17,17,.55) 70%),url(${IMG})` }}>
        <div className="container">
            <span>
                Jundiaí, Várzea Paulista e região
            </span>
            <h1>Forros e divisórias para transformar seu ambiente</h1>
            <p className="lead lead--light">Soluções profissionais para projetos residenciais, comerciais e industriais, do planejamento ao acabamento.</p>
            <div className="btns">
                <a className="btn btn--red" href={URL}>Solicitar orçamento →</a>
            <a className="btn btn--ghost" href="#projetos">Ver nossos projetos</a>
            </div>
        </div>
    </section>
}