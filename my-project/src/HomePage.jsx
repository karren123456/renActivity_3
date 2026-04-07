import { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h1>Welcome to React Activity 3</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
        }}>
          <h2>🔄 Conditional Rendering</h2>
          <p>Conditional rendering in React allows you to render different components or elements based on certain conditions. This is often done using JavaScript operators like <code>if</code>, ternary operators (<code>condition ? true : false</code>), or logical <code>&&</code>.</p>
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            padding: '1rem',
            borderRadius: '10px',
            fontFamily: 'monospace',
            fontSize: '14px',
            marginTop: '1rem'
          }}>
            {`{isLoggedIn && <Dashboard />}
{user ? <Profile user={user} /> : <Login />}`}
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
        }}>
          <h2>⚡ useEffect Hook</h2>
          <p><code>useEffect</code> is a React Hook that lets you perform side effects in function components. It runs after every render by default, but you can control when it runs by passing dependencies.</p>
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            padding: '1rem',
            borderRadius: '10px',
            fontFamily: 'monospace',
            fontSize: '14px',
            marginTop: '1rem'
          }}>
            {`useEffect(() => {
  document.title = 'My App';
}, []); // Empty array = run once`}
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #fff3e0, #ffcc02)',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
        }}>
          <h2>🧭 Routing Components</h2>
          <p>React Router provides components like <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, <code>Link</code>, and <code>Outlet</code> to handle navigation in single-page applications.</p>
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            padding: '1rem',
            borderRadius: '10px',
            fontFamily: 'monospace',
            fontSize: '14px',
            marginTop: '1rem'
          }}>
            {`<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>`}
          </div>
        </div>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
        padding: '2rem',
        borderRadius: '15px',
        marginTop: '2rem',
        textAlign: 'center'
      }}>
        <h2>🎯 Activity Features</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.8)', borderRadius: '10px' }}>
            <strong>📊 Price Checker</strong><br />
            Calculate totals with validation
          </div>
          <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.8)', borderRadius: '10px' }}>
            <strong>🌐 API Practice</strong><br />
            Full CRUD operations with Axios
          </div>
          <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.8)', borderRadius: '10px' }}>
            <strong>🎨 Modern Design</strong><br />
            Responsive and beautiful UI
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;