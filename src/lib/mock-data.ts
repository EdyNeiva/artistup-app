import type { User, Gig, Proposal } from "@/context/AuthContext";

export const MOCK_USERS: User[] = [
    {
      id: 'admin-001',
      nome: 'Administrador',
      email: 'artistupro@gmail.com',
      password: 'Roinuj1.', // Add password for mock user creation
      role: 'admin',
      accountType: 'admin', // accountType for admin is a special case
      createdAt: "2025-09-28T12:00:00Z",
      status: 'ativo',
    },
    {
        id: 'user-1758793065000',
        nome: 'Mariana Andrade',
        email: 'mariana.andrade@email.com',
        password: 'password123', // Add password for mock user creation
        role: 'user',
        accountType: 'artista',
        profilePicture: 'https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxmZW1hbGUlMjBzbWlsaW5nJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzU4NzkzMDY1fDA&ixlib=rb-4.0.3&q=80&w=1080',
        bio: "Sou uma artista apaixonada pela música, com mais de 10 anos de experiência tocando em eventos e festivais. Minha especialidade é o rock clássico, mas também me aventuro pelo blues e soul. Procuro sempre trazer uma energia contagiante para o palco.",
        city: "São Paulo, SP",
        artisticStyle: "Rock Clássico",
        availability: "Fins de semana",
        isPublic: true,
        vertentes: ["Cantor(a)", "Músico Instrumentista"],
        portfolio: [
            { type: 'image', url: 'https://picsum.photos/seed/p1/600/400', description: 'Show em São Paulo' },
            { type: 'video', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Clipe Oficial "Rockstar"' },
        ],
        reviews: [
            { producerName: 'Produtora Som Livre', rating: 5, comment: 'Excelente profissional, pontual e muito talentoso.' },
            { producerName: 'Eventos Musicais Ltda.', rating: 4, comment: 'Ótima performance, o público adorou.' },
        ],
        bankInfo: { bankName: 'Banco Inter', agency: '0001', account: '1234567-8', accountType: 'corrente', cpf: '123.456.789-00' },
        createdAt: '2024-05-10T10:00:00Z',
        status: 'ativo',
    },
    {
        id: 'user-2',
        nome: 'Produtora Som Livre',
        email: 'contato@somlivre.com',
        password: 'password123',
        role: 'user',
        accountType: 'produtor',
        city: 'Rio de Janeiro, RJ',
        companyType: 'Gravadora e Produtora de Eventos',
        plan: 'Premium',
        hireHistory: [
             { artistName: 'Mariana Andrade', date: '2023-10-15', status: 'Concluído' },
             { artistName: 'Banda Scorpions Cover', date: '2023-11-20', status: 'Concluído' },
        ],
        createdAt: '2024-05-12T11:00:00Z',
        status: 'ativo',
    },
     {
        id: 'user-3',
        nome: 'Carlos Ferreira',
        email: 'carlos.produtor@email.com',
        password: 'password123',
        role: 'user',
        accountType: 'hibrido',
        city: 'Belo Horizonte, MG',
        companyType: 'Produtor Independente',
        plan: 'Free',
        artisticStyle: 'DJ de Eletrônica',
        availability: 'Noites',
        vertentes: ["DJ"],
        createdAt: '2024-05-20T14:00:00Z',
        status: 'ativo',
    },
     {
        id: 'user-4',
        nome: 'Ana B.',
        email: 'ana.b@email.com',
        password: 'password123',
        role: 'user',
        accountType: 'artista',
        city: 'São Paulo, SP',
        artisticStyle: 'Fotógrafa de Eventos',
        availability: 'Diurno',
        vertentes: ["Fotógrafo(a)"],
        createdAt: '2024-05-28T09:00:00Z',
        status: 'ativo',
    }
];

// Helper to get all users from local storage or fall back to mock data
export function getAllMockUsers(): User[] {
    if (typeof window === 'undefined') {
      return MOCK_USERS;
    }
    const storedUsers = localStorage.getItem('artistup-users');
    return storedUsers ? JSON.parse(storedUsers) : MOCK_USERS;
}
