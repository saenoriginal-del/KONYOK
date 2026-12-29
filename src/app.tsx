import { useEffect, useState } from 'react';

export default function App() {
  const [height, setHeight] = useState('100dvh');

  useEffect(() => {
    const sync = () => setHeight(`${window.innerHeight}px`);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  return (
    <iframe
      src="/KONYOK_2.html"
      title="KONYOK"
      style={{ width: '100vw', height, border: 'none', display: 'block', background: '#0b0d11' }}
      allow="geolocation; clipboard-write"
    />
  );
}
