import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import api, { TOKEN_STORAGE_KEY } from '../utils/api';

const LEGACY_TOKEN_STORAGE_KEY = 'token';
const AuthContext = createContext(null);

const normalizeUser = (userData) => {
  if (!userData) return null;

  const firstName = userData.first_name || userData.firstName || '';
  const lastName = userData.last_name || userData.lastName || '';
  const fullName = `${firstName} ${lastName}`.trim();

  return {
    ...userData,
    first_name: firstName,
    last_name: lastName,
    name: userData.name || fullName || userData.email || 'Traveler',
    avatar: userData.avatar || null,
  };
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const applyLoginState = useCallback((userData, token) => {
    const normalizedUser = normalizeUser(userData);

    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY);
    localStorage.setItem('te_user', JSON.stringify(normalizedUser));
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    setUser(normalizedUser);

    return normalizedUser;
  }, []);

  const clearAuthState = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY);
    localStorage.removeItem('te_user');
    delete api.defaults.headers.common.Authorization;
    setUser(null);
  }, []);

  const refreshUser = useCallback(
    async (tokenOverride) => {
      const token =
        tokenOverride ||
        localStorage.getItem(TOKEN_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_TOKEN_STORAGE_KEY);

      if (!token) return null;

      const { data } = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });

      return applyLoginState(data.user, token);
    },
    [applyLoginState]
  );

  useEffect(() => {
    (async () => {
      const token =
        localStorage.getItem(TOKEN_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_TOKEN_STORAGE_KEY);

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        await refreshUser(token);
      } catch {
        clearAuthState();
      } finally {
        setLoading(false);
      }
    })();
  }, [clearAuthState, refreshUser]);

  const login = useCallback(
    (userData, token) => applyLoginState(userData, token),
    [applyLoginState]
  );

  const loginWithGoogle = useCallback(
    (userData, token) => applyLoginState(userData, token),
    [applyLoginState]
  );

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore logout API failures and clear local auth state anyway
    }

    clearAuthState();
  }, [clearAuthState]);

  const forgotPassword = useCallback(async (payload) => {
    const { data } = await api.post('/auth/forgotpassword', payload);
    return data;
  }, []);

  const verifyOTP = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/verify', payload);
      const token = data?.data?.token;

      if (data?.status && token) {
        if (data.data.user) {
          applyLoginState(data.data.user, token);
        } else {
          await refreshUser(token);
        }
      }

      return data;
    },
    [applyLoginState, refreshUser]
  );

  const resetPassword = useCallback(async (payload, token) => {
    const { data } = await api.post('/auth/resetpassword', payload, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    return data;
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8f8f6',
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            border: '3px solid #e5e7eb',
            borderTop: '3px solid #1a56db',
            borderRadius: '50%',
            animation: 'spin .8s linear infinite',
          }}
        />
        <style>{`@keyframes spin{ to{ transform:rotate(360deg) } }`}</style>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithGoogle,
        logout,
        loading,
        forgotPassword,
        verifyOTP,
        resetPassword,
        refreshUser,
        setUserData: setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
