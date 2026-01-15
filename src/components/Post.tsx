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

export interface PostType {
  id: number;
  author: Author;
  content: {
    type: 'paragraph' | 'link';
    content: string;
  }[];
  publishedAt: Date;
}

interface PostProps {
    post: PostType;
}



export function Post({ post }: PostProps) {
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

    const dateFormatted = format(post.publishedAt, "d 'de' LLLL 'às' HH:mm'h'", {
        locale: ptBR,
    });

    const publishedDateRelativeToNow = formatDistanceToNow(post.publishedAt, {
        locale: ptBR,
        addSuffix: true,
    });

    function handleAddComent(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // Cast do target para HTMLFormElement
        const form = event.target as HTMLFormElement;

        // Acessa o input pelo name
        const input = form.elements.namedItem('coment') as HTMLInputElement;

        const newComentText = input.value;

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
                <div className={styles.author}>
                    <Avatar src={post.author.avatar_url} />
                    <div className={styles.authorInfo}>
                        <strong>{post.author.name}</strong>
                        <span>{post.author.role}</span>
                    </div>
                </div>

                <time title={dateFormatted} dateTime={post.publishedAt.toISOString()}>
                    {publishedDateRelativeToNow}
                </time>
            </header>

            <div className={styles.content}>
                {post.content.map(line => {
                    if (line.type === 'paragraph')
                        return <p key={line.content}>{line.content}</p>;
                    else if (line.type === 'link')
                        return <p key={line.content}><a href="#">{line.content}</a></p>;
                })}
            </div>

            <hr />

            <form onSubmit={handleAddComent} className={styles.comentForm}>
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