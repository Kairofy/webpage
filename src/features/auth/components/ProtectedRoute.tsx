import { Outlet } from 'react-router';

/**
 * ProtectedRoute pasivo. 
 * Confía en que las peticiones de datos internas fallarán con 401 
 * si la cookie de sesión no es válida, disparando el redirect global en App.tsx.
 */
export const ProtectedRoute = () => {
  return <Outlet />;
};

/**
 * PublicRoute.
 * Nota: Sin localStorage o un endpoint 'me', no podemos saber si el usuario 
 * está logueado de forma síncrona para redirigir fuera del login.
 * Por ahora, permitimos ver el login siempre.
 */
export const PublicRoute = () => {
  return <Outlet />;
};
