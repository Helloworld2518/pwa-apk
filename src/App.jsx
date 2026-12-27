import { useEffect } from 'react';

function App() {
  // Ganti URL ini ke 'https://mbasic.facebook.com' jika HP Android sangat tua / RAM kecil
  const TARGET_URL = 'https://m.facebook.com';

  useEffect(() => {
    window.location.replace(TARGET_URL);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      margin: 0,
      backgroundColor: '#ffffff',
      fontFamily: 'sans-serif',
      color: '#1877f2'
    }}>
      <img
        src="/fb-icon-192.png"
        alt="Facebook"
        style={{ width: '72px', height: '72px', borderRadius: '16px', marginBottom: '16px' }}
      />
      <p style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 8px 0' }}>
        Membuka Facebook...
      </p>
      <a
        href={TARGET_URL}
        style={{ fontSize: '13px', color: '#65676b', textDecoration: 'underline' }}
      >
        Ketuk di sini jika tidak otomatis dialihkan
      </a>
    </div>
  );
}

export default App;
