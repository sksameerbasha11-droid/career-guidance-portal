import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('cgp_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }

    try {
      const data = await apiRequest('/auth/me');
      setUser(data.user);
      return data.user;
    } catch {
      localStorage.removeItem('cgp_token');
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  /**
   * If a student took the assessment before logging in, save pending responses automatically.
   */
  const syncPendingAssessment = useCallback(async () => {
    const raw = sessionStorage.getItem('cgp_pending_assessment');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        await apiRequest('/assessments', {
          method: 'POST',
          body: JSON.stringify({ responses: parsed })
        });
      }
    } catch {
      // Ignore if pending payload cannot be saved
    } finally {
      sessionStorage.removeItem('cgp_pending_assessment');
    }
  }, []);

  const login = async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    localStorage.setItem('cgp_token', data.token);
    await syncPendingAssessment();
    const fullUser = await refreshUser();
    return fullUser || data.user;
  };

  const register = async ({ name, email, password, education_stage }) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, education_stage })
    });
    localStorage.setItem('cgp_token', data.token);
    await syncPendingAssessment();
    const fullUser = await refreshUser();
    return fullUser || data.user;
  };

  const logout = () => {
    localStorage.removeItem('cgp_token');
    setUser(null);
  };

  const toggleBookmark = async (careerId) => {
    const data = await apiRequest(`/users/me/bookmarks/${careerId}`, {
      method: 'POST'
    });
    await refreshUser();
    return data;
  };

  const toggleSkill = async (skillId) => {
    const data = await apiRequest('/users/me/skills', {
      method: 'PUT',
      body: JSON.stringify({ toggle_skill_id: skillId })
    });
    await refreshUser();
    return data;
  };

  const updateStage = async (educationStage) => {
    const data = await apiRequest('/users/me/stage', {
      method: 'PUT',
      body: JSON.stringify({ education_stage: educationStage })
    });
    await refreshUser();
    return data;
  };

  const isBookmarked = (careerId) => {
    if (!user?.saved_careers) return false;
    return user.saved_careers.some((c) => (c._id || c) === careerId);
  };

  const hasSkill = (skillId) => {
    if (!user?.my_skills) return false;
    return user.my_skills.some((s) => (s._id || s) === skillId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser,
        toggleBookmark,
        toggleSkill,
        updateStage,
        isBookmarked,
        hasSkill
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
