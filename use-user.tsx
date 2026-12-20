
'use client';

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';

export interface UserProfile {
  name: string;
  email: string;
  image?: string;
  course?: string;
  year?: string;
  semester?: string;
  major?: string;
  careerGoal?: string;
  collegeStart?: string;
  collegeEnd?: string;
  focusWindows?: string[];
}

export interface UserContextType {
    user: UserProfile;
    firebaseUser: FirebaseUser | null;
    loading: boolean;
    updateUser: (newProfile: Partial<UserProfile>) => Promise<void>;
}

export const defaultUser: UserProfile = {
    name: 'Guest',
    email: '',
};

export const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const auth = useAuth();
    const db = useFirestore();
    
    const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
    const [user, setUser] = useState<UserProfile>(defaultUser);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
            if (!user) {
                setUser(defaultUser);
                setLoading(false);
            }
        });
        return () => unsubscribe();
    }, [auth]);

    useEffect(() => {
        if (!firebaseUser) return;

        setLoading(true);
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        const unsubUser = onSnapshot(userDocRef, (doc) => {
            if (doc.exists()) {
                const userData = doc.data() as UserProfile;
                setUser({ ...defaultUser, ...userData, email: firebaseUser.email! });
            } else {
                 setUser({ ...defaultUser, email: firebaseUser.email! });
            }
            setLoading(false);
        });

        return () => unsubUser();
    }, [firebaseUser, db]);


    const updateUser = useCallback(async (newProfile: Partial<UserProfile>) => {
        if (!firebaseUser) return;
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        await setDoc(userDocRef, newProfile, { merge: true });
    }, [firebaseUser, db]);
    
    const value = useMemo(() => ({
        user,
        firebaseUser,
        loading,
        updateUser,
    }), [user, firebaseUser, loading, updateUser]);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
