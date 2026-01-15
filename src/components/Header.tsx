import style from './Header.module.css';
import logo from '../assets/eu.jpg';


//console.log(style);

export function Header () {
    return (
        <header className={style.header}>
            <img src={logo} alt="Logo" />
            <strong>Ignite Feed</strong>
        </header>
    )
}