import { format, formatDistanceToNow } from 'date-fns';
import { useState, type ChangeEvent, type FormEvent, type InvalidEvent } from 'react';
import { ptBR } from 'date-fns/locale';
import styles from './Post.module.css';
import { Avatar } from "./Avatar";
import { Coment } from "./Coment";

interface Author {
    name: string;
    role: string;
    avatar_url: string;
}

interface PostProps {
    author: Author;
    content: {
        type: 'paragraph' | 'link';
        content: string;
    }[];
    publishedAt: Date;
}

export function Post({ author, content, publishedAt }: PostProps) {
    const [coments, setComents] = useState([
        "Post muito bacana, hein?!",
    ]);

    const [newComentText, setNewComentText] = useState('');

    //console.log(author); 

    /*
    const dateFormatted = publishedAt.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
    */
   /*
   const dateFormatted = Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
   }).format(publishedAt);
   */

   const dateFormatted = format(publishedAt, "d 'de' LLLL 'às' HH:mm'h'", {
    locale: ptBR,
   });

    const publishedDateRelativeToNow = formatDistanceToNow(publishedAt, {
        locale: ptBR,
        addSuffix: true,
    });

    function hendleAddComent(event: FormEvent) {
        event.preventDefault();

        //console.log(event.target.coment.value);

        const newComentText = event.target.coment.value;

        setComents([...coments, newComentText]);
        setNewComentText('');
    }

    function hendleNewComentChange(event: ChangeEvent<HTMLTextAreaElement>) {
        event.target.setCustomValidity('');
        setNewComentText(event.target.value);
    }

    function hendleNewComentInvalid(event: InvalidEvent<HTMLTextAreaElement>) {
        event.target.setCustomValidity('Esse campo é obrigatório!');
    }

    function deleteComent(comentToDelete: string) {
        const comentsWithoutDeletedOne = coments.filter(coment => {
            return coment !== comentToDelete;
        });
        
        setComents(comentsWithoutDeletedOne);
    }

    const isNewCommentInput = newComentText.length === 0;

    return (
        <article className={styles.post}>
            <header>
                <div className={ styles.author }>
                    <Avatar src={ author.avatar_url } />
                    <div className={ styles.authorInfo }>
                        <strong>{ author.name }</strong>
                        <span>{ author.role }</span>
                    </div>
                </div>
            
                <time title= {dateFormatted} dateTime={publishedAt.toISOString()}>
                    {publishedDateRelativeToNow}
                </time>
            </header>

            <div className={styles.content}>
                {content.map(line => {
                    if (line.type === 'paragraph')
                        return <p key={line.content}>{line.content}</p>;
                    else if (line.type === 'link')
                        return <p key={line.content}><a href="#">{line.content}</a></p>;
                })}
            </div>

            <hr />

            <form onSubmit={hendleAddComent} className={styles.comentForm}>
                <strong>Deixe seu feedback</strong>
                <textarea 
                    name='coment'
                    onChange={hendleNewComentChange}
                    placeholder="Deixe um comentário"
                    value={newComentText}
                    required
                    onInvalid={hendleNewComentInvalid}
                />  
                <footer>
                    <button type="submit" disabled={isNewCommentInput}>Publicar</button>
                </footer>
            </form>
            
            <div className={styles.comentsList}>
                {coments.map(coment => {
                    return (
                        
                        <Coment 
                            key={coment}
                            content={coment}
                            onDeleteComent={deleteComent}
                        />
                    )
                })}
            </div>
        </article>


    )    
}