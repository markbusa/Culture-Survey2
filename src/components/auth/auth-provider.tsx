
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Set a timeout to handle cases where Firebase auth takes too long or fails silently.
    const authTimeout = setTimeout(() => {
        if (loading) {
            console.warn("Auth state check timed out. Forcing loading to finish.");
            setLoading(false);
        }
    }, 5000); // 5-second timeout

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      clearTimeout(authTimeout); // Clear the timeout if auth responds in time
      setUser(currentUser);
      setLoading(false);
    });

    return () => {
        unsubscribe();
        clearTimeout(authTimeout);
    }
  }, []);

  useEffect(() => {
    if (loading) return; // Don't do anything until auth state is confirmed

    const isAuthPage = pathname === '/login';

    if (!user && !isAuthPage) {
      router.push('/login');
    } else if (user && isAuthPage) {
      router.push('/dashboard');
    }
  }, [user, loading, pathname, router]);

  const shouldShowLoader = loading || (user && pathname === '/login') || (!user && pathname !== '/login');

  if (shouldShowLoader) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
