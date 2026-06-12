import BongoImg from './assets/faviBongo.jpg'
function Header(){
    return(
    <header className="banner">
        <img className="bannerlogo" src = {BongoImg} alt = "BongoImg"></img>
        <h2 className="bannerText">BongoCat</h2>
    </header>
    );
}

export default Header;