
'use client';
import FirebaseProvider from './provider';
import { app, auth, db } from './config';

export default function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
    const value = { app, auth, db };
    return <FirebaseProvider value={value}>{children}</FirebaseProvider>;
}
