import "./style.css"
import illustrationHarry from "../../assets/illustracaoHarry.svg"

export const CardCharacter = ({ name, image }) => {
    return (
        <div className="card">
            <img src={image} alt="Ilustração do Harry Potter" />
            <h3>{name}</h3>
        </div>
    )
}