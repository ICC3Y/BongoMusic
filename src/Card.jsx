import BongoImg from './assets/faviBongo.jpg'

function Card(){
    return(
        <div className="card">
            <img src = {BongoImg} alt = "BongoImg"></img>
            <h2 className="cardTitle">This is Bongo</h2>
            <p className="cardText">He likes to play the table like a bongo</p>

        </div>
    )
}

export default Card;