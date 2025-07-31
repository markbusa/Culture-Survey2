
'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, createContext, useContext, useCallback } from 'react';
import { Loader2 } from 'lucide-react';

export type Role = 'super-admin' | 'interviewer';

interface AuthContextType {
  role: Role;
  loading: boolean;
  setRole: (role: Role) => void;
  user: { displayName: string, email: string, photoURL?: string } | null;
}

const mockUsers = {
    'super-admin': {
        displayName: 'Super Admin',
        email: 'admin@example.com',
        photoURL: `https://placehold.co/100x100.png`
    },
    'interviewer': {
        displayName: 'Interviewer',
        email: 'interviewer@example.com',
        photoURL: `https://placehold.co/100x100.png`
    }
}


const AuthContext = createContext<AuthContextType>({
  role: 'interviewer',
  loading: true,
  setRole: () => {},
  user: null,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('interviewer');
  const [user, setUser] = useState(mockUsers.interviewer);
  const [loading, setLoading] = useState(false); // No real loading needed for mock

  const handleSetRole = useCallback((newRole: Role) => {
    setRole(newRole);
    setUser(mockUsers[newRole]);
  }, []);


  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, role, loading, setRole: handleSetRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
