import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(setPost);
  }, [id]);

  const loadComments = () => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then(res => res.json())
      .then(setComments);
  };

  return post ? (
    <>
      <button onClick={() => navigate('/posts')}>&larr; Назад</button>
      <article>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>

      <button onClick={loadComments}>Показать комментарии</button>
      {comments && (
        <ul>
          {comments.map(c => (
            <li key={c.id}>
              <strong>{c.name}</strong>: {c.body}
            </li>
          ))}
        </ul>
      )}
    </>
  ) : <p>Загрузка...</p>;
}
