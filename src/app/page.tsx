
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
  const { user, loading, lastSelectedRole } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // Aguarde o carregamento do estado de autenticação
    }

    if (user) {
      // 1. Redirecionamento para Admin
      if (user.role === 'admin') {
        router.replace('/admin/dashboard');
        return;
      }

      // 2. Redirecionamento para Híbrido (seletor de perfil)
      if (user.accountType === 'hibrido' && !lastSelectedRole) {
        router.replace('/select-profile');
        return;
      }
      
      const effectiveRole = lastSelectedRole || user.accountType;

      // 3. Redirecionamento para Artista
      if (effectiveRole === 'artista') {
        // Verifica se o perfil de artista está completo
        if (!user.city || !user.artisticStyle) {
          router.replace('/artist-dashboard/edit-profile');
        } else {
          router.replace('/artist-dashboard');
        }
        return;
      }

      // 4. Redirecionamento para Produtor
      if (effectiveRole === 'produtor') {
        // Verifica se o perfil de produtor está completo
        if (!user.city || !user.companyType) {
          router.replace('/producer-dashboard/edit-profile');
        } else {
          router.replace('/producer-dashboard');
        }
        return;
      }
      
    } else {
      // 5. Se não houver usuário, redireciona para o login
      router.replace('/login');
    }
  }, [user, loading, router, lastSelectedRole]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <p>Carregando...</p>
      </div>
    </div>
  );
}
