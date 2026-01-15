import { ThumbsUp, Trash } from "phosphor-react";
import styles from './Coment.module.css';
import { useState } from 'react';
import { Avatar } from "./Avatar";

interface ComentProps {
    content: string;
    onDeleteComent: (coment: string) => void;
}

export function Coment({ content, onDeleteComent }: ComentProps) {
    
    const [likeCount, setLikeCount] = useState(0);

    function hendleDeleteComent() {
        console.log('Deletar comentário');
        onDeleteComent(content);
    }

    function hendleLikeComment() {
        //setLikeCount(likeCount + 1);
        function updateLikeCount(state: number) {
            return state + 1;
        }
        setLikeCount(updateLikeCount);
    }

    return (
        <div className={styles.coment}>
            <Avatar hasBorder src="https://avatars.githubusercontent.com/u/178899953?s=96&v=4" alt="Texto" />

            <div className={styles.comentBox}>
                <div className={styles.comentContent}>
                    <header className={styles.header}>
                        <div className={styles.authorAndTime}>
                            <strong>André</strong>
                            <time title='04 Jan 2026' dateTime="2026-01-04 14:30:30">Cerca de 1h atrás</time>
                        </div>
                        <button  onClick={hendleDeleteComent} title="Deletar comentário">
                            <Trash size={24} />    
                        </button>    
                    </header>
                    <p>{content}</p>
                </div>
                <footer>
                    <button onClick={hendleLikeComment} >
                        <ThumbsUp />
                        Aplaudir <span>{likeCount}</span>
                    </button>
                </footer>
            </div>
        </div>
    )
}