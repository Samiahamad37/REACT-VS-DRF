import React, { useEffect, useState } from 'react';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (!token) {
          setError('No access token found. Please log in.');
          return;
        }
        const response = await fetch('http://localhost:8000/api/user/', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.detail || 'Failed to fetch user data');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    window.location.href = '/';
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <nav className="col-md-2 d-none d-md-block bg-light sidebar p-0 border-end">
          <div className="sidebar-sticky pt-3 bg-dark">
            <ul className="nav flex-column">
              <li className="nav-item">
                <a href="#">Dashboard</a>
              </li>
              <li>
                 <img
                   src={user.profile && user.profile.profile_pic
                   ? `http://localhost:8000${user.profile.profile_pic}`
                   : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username || user.email)}`}
                   alt="avatar"
                  className="rounded-circle"
                   width="60"
                    height="60"
                 />
              </li>
             
        
              
              <li className="nav-item">
                <a className="nav-link" href="profile">Profile</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="settings">Settings</a>
              </li>
              <li className="nav-item mt-3">
                <button className="btn btn-outline-danger w-100" onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="col-md-10 ms-sm-auto px-4 py-4">
          <h2>Dashboard</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          {user ? (
            <>
              {/* Profile Section */}
              <div className="card mb-4" style={{maxWidth: '400px'}}>
                <div className="card-body d-flex align-items-center">
                  <div className="me-3">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.username || user.email)}`} alt="avatar" className="rounded-circle" width="60" height="60" />
                  </div>
                  <div>
                    <h5 className="card-title mb-1">{user.username || user.email}</h5>
                    <p className="card-text mb-0">{user.email}</p>
                  </div>
                </div>
              </div>

              {/* Example Widgets/Statistics */}
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="card text-bg-primary mb-3">
                    <div className="card-body">
                      <h5 className="card-title">Widget 1</h5>
                      <p className="card-text">Some quick example stats or info here.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card text-bg-success mb-3">
                    <div className="card-body">
                      <h5 className="card-title">Widget 2</h5>
                      <p className="card-text">Another widget with more info.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card text-bg-warning mb-3">
                    <div className="card-body">
                      <h5 className="card-title">Widget 3</h5>
                      <p className="card-text">You can add charts, stats, etc.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p>Loading user data...</p>
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;