import "./style.css"
import illustrationHarryPotter from "../../assets/illustracaoHarry.svg"
import logoHarryPotter from "../../assets/logoHarryPotter.svg"

export const Main = () => {
    return (
        <main>
            <img src={illustrationHarryPotter} alt="Ilustração do Harry Potter" />

            <div className="content-main">
                <img src={logoHarryPotter} alt="Logo do Harry Potter" />
                <h1>Bem-vindos ao <span>consumo de API do Harry Potter</span></h1>
                <p>Aqui você encontra informações sobre os personagens de HarryPotter</p>

                <div className="container-btn-main">
                    <button className="btn-primary">Veja agora</button>
                    <button className="btn-secondary">Saiba mais</button>
                </div>
            </div>
        </main>
    )
}