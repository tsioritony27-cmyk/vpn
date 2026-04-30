import { useState, useCallback, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

interface User {
  id: string;
  email: string;
  displayName: string;
}

const STORAGE_KEY = 'vpn_monitor_user';

function validateLogin(email?: string, password?: string) {
  if (!email || !password) throw new Error('Veuillez remplir tous les champs');
  if (password.length < 6) throw new Error('Le mot de passe doit contenir au moins 6 caractères');
}

function validateRegistration(email?: string, password?: string, confirmPassword?: string) {
  if (!email || !password) throw new Error('Veuillez remplir tous les champs');
  if (password !== confirmPassword) throw new Error('Les mots de passe ne correspondent pas');
  if (password.length < 6) throw new Error('Le mot de passe doit contenir au moins 6 caractères');
  if (!email.includes('@')) throw new Error('Adresse e-mail invalide');
}

function createMockUser(email: string): User {
  return {
    id: `user_${Date.now()}`,
    email,
    displayName: email.split('@')[0],
  };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await SecureStore.getItemAsync(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch (e) {
      console.error('Failed to load user:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      validateLogin(email, password);

      const mockUser = createMockUser(email);
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    } catch (e: any) {
      console.error('Login error:', e);
      setError(e.message || 'Erreur de connexion');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string, confirmPassword: string) => {
    setIsLoading(true);
    setError(null);
    try {
      validateRegistration(email, password, confirmPassword);

      const mockUser = createMockUser(email);
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    } catch (e: any) {
      console.error('Registration error:', e);
      setError(e.message || 'Erreur d\'inscription');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    setUser(null);
  }, []);

  return { user, isLoading, error, login, register, logout, setError };
}
