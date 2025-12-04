import React from 'react';

function Logout() {
    const handleLogout = () => {
        localStorage.removeItem('access_token');
        window.location.href = '/';
    }
    return (
        <div>
            <h1>Logout</h1>
        </div>
    )
}

export default Logout;