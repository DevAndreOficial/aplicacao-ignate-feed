import styles from './Sidebar.module.css'
import { Avatar } from "./Avatar";

export function Sidebar () {
    return (
        <aside className={styles.sidebar}>
            <img src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=50&w=500&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className={styles.cover} />
            
            <div className={styles.profile}>
                <Avatar src="https://avatars.githubusercontent.com/u/178899953?s=96&v=4" />
                <strong>André Gideão</strong>
                <span>Web Developer</span>
            </div>

            <footer>    
                <a href="#">Editar seu perfil</a>
            </footer>
        </aside>    
    )

}