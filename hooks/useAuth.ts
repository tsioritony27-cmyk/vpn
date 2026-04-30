import { useState, useCallback, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

interface User {
  id: string;
  email: string;
  displayName: string;
}

const STORAGE_KEY = 'vpn_monitor_user';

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
      console.log('No stored user');
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulated auth for MVP
      if (!email || !password) throw new Error('Veuillez remplir tous les champs');
      if (password.length < 6) throw new Error('Le mot de passe doit contenir au moins 6 caractères');

      const mockUser: User = {
        id: `user_${Date.now()}`,
        email,
        displayName: email.split('@')[0],
      };
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    } catch (e: any) {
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
      if (!email || !password) throw new Error('Veuillez remplir tous les champs');
      if (password !== confirmPassword) throw new Error('Les mots de passe ne correspondent pas');
      if (password.length < 6) throw new Error('Le mot de passe doit contenir au moins 6 caractères');
      if (!email.includes('@')) throw new Error('Adresse e-mail invalide');

      const mockUser: User = {
        id: `user_${Date.now()}`,
        email,
        displayName: email.split('@')[0],
      };
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    } catch (e: any) {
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
