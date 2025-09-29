
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ProfileSelector } from '@/components/auth/ProfileSelector';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import type { Metadata } from 'next';


// This is a client component, so we can't export metadata directly.
// We can use a trick or just set it in the head if needed.
// For now, we omit the static metadata export.

export default function SelectProfilePage() {
    const { user, loading, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && (!user || user.accountType !== 'hibrido')) {
            router.replace('/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <p>Carregando...</p>
            </div>
        );
    }
    
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
             <div className="absolute top-4 right-4">
                <Button variant="ghost" onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                </Button>
            </div>
            <div className="w-full max-w-2xl text-center">
                <div className="flex justify-center mb-4">
                    <Logo />
                </div>
                <h1 className="text-3xl font-bold mb-2">Selecione seu perfil</h1>
                <p className="text-muted-foreground mb-8">Como você quer entrar hoje, {user.nome}?</p>
                <ProfileSelector />
            </div>
        </div>
    );
}
