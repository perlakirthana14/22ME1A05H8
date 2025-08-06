import { useState } from 'react';
import URLForm from '../components/URLForm';
import URLList from '../components/URLList';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function ShortenerPage() {
  const [urls, setUrls] = useState([]);

  const handleShorten = (shortened) => {
    setUrls([...urls, ...shortened]);
  };

    const { shortcode } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
    if (shortcode) {
        const stored = JSON.parse(localStorage.getItem('urlStats')) || [];
        const entry = stored.find((x) => x.shortcode === shortcode);
        if (entry) {
        window.location.href = entry.original;
        } else {
        navigate('/');
        }
    }
    }, [shortcode]);

  return (
    <>
      <h2>Shorten Your URLs</h2>
      <URLForm onShorten={handleShorten} />
      <URLList urls={urls} />
    </>
  );
}
