import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Author Profiles</h1>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ margin: '10px 0' }}>
            <Link to="/author/john-doe" style={{ color: '#007bff', textDecoration: 'none' }}>
              John Doe
            </Link>
          </li>
          <li style={{ margin: '10px 0' }}>
            <Link to="/author/jane-smith" style={{ color: '#007bff', textDecoration: 'none' }}>
              Jane Smith
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Home;