import { useEffect } from 'react';

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      margin: 0,
      backgroundColor: '#1877f2',
      color: '#ffffff',
      fontFamily: 'sans-serif'
    }}>
      <img
        src="/fb-icon-192.png"
        alt="Facebook"
        style={{ width: '80px', height: '80px', borderRadius: '18px', marginBottom: '16px' }}
      />
      <p style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>
        Facebook Web Wrapper
      </p>
      <p style={{ fontSize: '13px', opacity: 0.9, marginTop: '8px' }}>
        Saat di-build ke APK, halaman ini otomatis memuat Facebook di dalam WebView.
      </p>
    </div>
  );
}

export default App;