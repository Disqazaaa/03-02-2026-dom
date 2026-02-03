import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Posts() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(setPosts);
  }, []);

  return posts ? (
    <>
      <h1>Посты</h1>
      {posts.map(p => (
        <article key={p.id}>
          <h2>{p.title}</h2>
          <Link to={`/posts/${p.id}`}>Открыть</Link>
        </article>
      ))}
    </>
  ) : <p>Загрузка...</p>;
}
