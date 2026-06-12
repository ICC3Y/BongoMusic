
import styles from "./Header.module.css"
import BongoImg from '../assets/faviBongo.jpg'

function Header(){
    return(
    <header className={styles.banner}>
        <img className={styles.bannerlogo} src = {BongoImg} alt = "BongoImg"></img>
        <h2 className={styles.bannerText}>BongoCat</h2>
    </header>
    );
}

export default Header;