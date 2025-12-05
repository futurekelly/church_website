import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'choir' | 'member' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

// Mock Users for "Django Groups" simulation
export const MOCK_USERS = {
  admin: {
    id: '1',
    name: 'Pastor John',
    email: 'admin@church.com',
    role: 'admin' as UserRole,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Serving the community for 20 years.',
  },
  choir: {
    id: '2',
    name: 'Sarah Melody',
    email: 'choir@church.com',
    role: 'choir' as UserRole,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Leading worship through song.',
  },
  member: {
    id: '3',
    name: 'Mark Faithful',
    email: 'member@church.com',
    role: 'member' as UserRole,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Happy to be part of the family.',
  }
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, role = 'member') => {
        // Simple mock login logic
        let mockUser = Object.values(MOCK_USERS).find(u => u.email === email);
        
        if (!mockUser) {
            // Create ad-hoc user if not one of the pre-defined ones
            mockUser = {
                id: Math.random().toString(36).substring(7),
                name: email.split('@')[0],
                email,
                role,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
                bio: 'New member'
            };
        }
        
        set({ user: mockUser, isAuthenticated: true });
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      updateProfile: (data) => set((state) => ({
        user: state.user ? { ...state.user, ...data } : null
      })),
    }),
    {
      name: 'church-auth-storage',
    }
  )
);
