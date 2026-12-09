import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiGet } from '../lib/api';
import { jitterFor } from '../utils/jitter';
import PinnedPost from '../components/PinnedPost';
import './AUPage.css';

export default function AUPage() {
  const { slug } = useParams();
  const [au, setAu] = useState(null);
  const [auCharacters, setAuCharacters] = useState([]);
  const [auPosts, setAuPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadAU() {
      setLoading(true);

      try {
        const auData = await apiGet(`/aus.php?slug=${slug}`);
        setAu(auData);
        setAuCharacters(auData.characters || []);

        const postsData = await apiGet(`/posts.php?au_id=${auData.id}`);
        setAuPosts(postsData);
      } catch (err) {
        if (err.message === 'Universe has yet to be created.') {
          setAu(null);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    void loadAU();
  }, [slug]);

  if (loading) {
    return <p className="loading-message">Retrieving folder…</p>;
  }

  if (error) {
    return <p className="error-message">The archive couldn't be reached: {error}</p>;
  }

  if (!au) {
    return (
      <div className="au-page-notfound">
        <p>This folder doesn't seem to exist in the archive.</p>
        <Link to="/archive">← Backtrack</Link>
      </div>
    );
  }

  return (
    <div className="au-page">
      <Link to="/archive" className="back-link">← Backtrack</Link>

      <header className="au-header">
        <p className="au-label">FOLDER</p>
        <h1 className="au-title">{au.title}</h1>
        <p className="au-description">{au.description}</p>

        {auCharacters.length > 0 && (
          <div className="au-characters">
            {auCharacters.map((c) => (
              <Link key={c.slug} to={`/character/${c.slug}`} className="au-character-chip">
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="corkboard">
        {auPosts.length > 0 ? (
          auPosts.map((post, i) => (
            <PinnedPost key={post.id} post={post} rotation={jitterFor(i)} index={i} />
          ))
        ) : (
          <p className="corkboard-empty">Nothing pinned here yet.</p>
        )}
      </div>
    </div>
  );
}
