import logoGithub from "../../assets/logoGitHub.svg"
import "./style.css"

export const Header = () => {
    return (
        <header>
            <span>Christian Rodrigues</span>
            <a href="https://github.com/chrscamargos">
                <img src={logoGithub} alt="Logo do Github" />
            </a>
        </header>
    )
}