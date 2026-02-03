import { Routes, Route, Link } from 'react-router-dom';
import Posts from './pages/Posts';
import Post from './pages/Post';

export default function App() {
  return (
    <>
      <header>
        <Link to="/posts">посты Йоу</Link>
      </header>
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<Post />} />
      </Routes>
    </>
  );
}
