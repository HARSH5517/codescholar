import { Navigate,useLocation } from 'react-router-dom'; import { useAuth } from '../context/AuthContext'; import { LoadingSpinner } from '../components/common/UI';
export function ProtectedRoute({children}){const{user,loading}=useAuth(),loc=useLocation();if(loading)return <LoadingSpinner label="Restoring session"/>;return user?children:<Navigate to="/login" state={{from:loc.pathname}} replace/>}
export function RoleRoute({roles,children}){const{user}=useAuth();return roles.includes(user?.role)?children:<Navigate to="/forbidden" replace/>}
