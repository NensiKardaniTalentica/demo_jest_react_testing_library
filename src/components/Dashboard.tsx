import { ReactElement } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { RootState, AppDispatch } from '../store/store';
import './Dashboard.css';

function Dashboard(): ReactElement {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = (): void => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Dashboard</h2>
        {user && (
          <>
            <img src={user.image} alt="avatar" className="avatar" />
            <p className="welcome">
              Welcome, <strong>{user.firstName} {user.lastName}</strong>!
            </p>
            <p>Username: <strong>{user.username}</strong></p>
            <p>Email: <strong>{user.email}</strong></p>
          </>
        )}
        <button className="btn-danger" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
