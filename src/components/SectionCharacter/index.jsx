import "./style.css"
import { CardCharacter } from "../CardCharacter"
import { useState } from "react"

export const SectionCharacter = () => {
    const [name, setName] = useState()
    const [image, setImage] = useState()

    fetch("https://potterapi-fedeperin.vercel.app/pt/characters")
        .then((res) => res.json())
        .then((data) => {
            setName(data[2].fullName)
            setImage(data[2].image)
        })

    return (
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2>

            <div className="cards-group">
                <CardCharacter name={name} image={image} />
                <CardCharacter name={name} image={image} />
            </div>
        </section>
    )
}