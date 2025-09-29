
"use client";

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Music, Briefcase } from 'lucide-react';

export function ProfileSelector() {
  const router = useRouter();
  const { setLastSelectedRole } = useAuth();

  const handleSelect = (role: 'artista' | 'produtor') => {
    setLastSelectedRole(role);
    router.push(role === 'artista' ? '/artist-dashboard' : '/producer-dashboard');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="hover:border-primary transition-colors duration-300">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <Music className="w-12 h-12 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Artista</h3>
          <p className="text-muted-foreground mb-6">Acessar seu painel de gerenciamento de carreira e músicas.</p>
          <Button className="w-full" onClick={() => handleSelect('artista')}>
            Entrar como Artista
          </Button>
        </CardContent>
      </Card>
      
      <Card className="hover:border-primary transition-colors duration-300">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
          <div className="p-4 bg-accent/10 rounded-full mb-4">
            <Briefcase className="w-12 h-12 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Produtor</h3>
          <p className="text-muted-foreground mb-6">Descobrir novos talentos e gerenciar seus projetos.</p>
          <Button className="w-full" variant="secondary" onClick={() => handleSelect('produtor')}>
            Entrar como Produtor
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
