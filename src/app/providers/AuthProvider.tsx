import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AuthUser } from '../../types/auth';
import {
  getUserById,
  getSessionUserId,
} from '../../lib/auth';
import {
  login as loginMutation,
  logout as logoutMutation,
  register as registerMutation,
  toAuthUser,
  type RegisterInput,
} from '../../lib/authMutations';


/** Valor expuesto por el contexto de autenticación. */
export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  register: (input: RegisterInput) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  refresh: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

/** Sincroniza la sesión de Google con el estado del provider. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    const id = getSessionUserId();
    const stored = id ? getUserById(id) : undefined;
    setUser(stored ? toAuthUser(stored) : null);
  }, []);

  useEffect(() => {
    refresh();
    setLoading(false);
    // Solo sesión local de demostración; no aceptar perfiles Google sin verificar.
    const onStorage = () => refresh();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refresh]);

  const register = useCallback(async (input: RegisterInput) => {
    const stored = await registerMutation(input);
    setUser(toAuthUser(stored));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const stored = await loginMutation(email, password);
    setUser(toAuthUser(stored));
  }, []);
  const loginWithGoogle = useCallback(async () => {
    throw new Error('Google requiere un backend que verifique la identidad. No disponible en esta demo.');
  }, []);

  const logout = useCallback(() => {
    logoutMutation();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, register, login, loginWithGoogle, logout, refresh }),
    [user, loading, register, login, loginWithGoogle, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook auxiliar para quienes prefieren importar desde el provider. */
export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext debe usarse dentro de <AuthProvider>.');
  }
  return context;
}
