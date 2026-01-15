import { Header } from "./components/Header"
import { Post } from "./components/Post"
import { Sidebar } from "./components/Sidebar";
import styles from './App.module.css';
import './global.css';
import { Coment } from "./components/Coment";

const posts = [
  {
    id: 1,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/178899953?s=96&v=4",
      name: "Andre Gideão",
      role: "Web Developer"
    },
    content: [
      { type: 'paragraph', content: 'Fala galeraa 👋' },
      { type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀' },
      { type: 'link', content: 'jane.design/doctorcare' },
      { type: 'paragraph', content: 'Gostei muito do resultado final! 😍' },
    ],
    publishedAt: new Date('2026-01-04 14:30:30'),
  },
  {
    id: 2,
    author: {
      avatar_url: "https://avatars.githubusercontent.com/u/234441576?v=4",
      name: "Fernanda Kipper",
      role: "Web Developer"
    },
    content: [
      { type: 'paragraph', content: 'Fala galeraa 👋' },
      { type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀' },
      { type: 'link', content: 'jane.design/doctorcare' },
      { type: 'paragraph', content: 'Gostei muito do resultado final! 😍' },
    ],
    publishedAt: new Date('2026-01-10 10:00:00'),
  }
]

export function App() {

  return (
    <div>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => {
            return (
              <Post
                key={post.id}
                author={post.author}
                content={post.content}
                publishedAt={post.publishedAt}
              />
            )
          })}
        </main>
      </div>
    </div>

  )
}
