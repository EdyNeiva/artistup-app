import { AuthLayout } from '@/components/auth/AuthLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | ArtistUp',
  description: 'Acesse sua conta ArtistUp.',
};

export default function LoginPage() {
  return (
    <AuthLayout
      title="Bem-vindo de volta!"
      description="Faça login para continuar na plataforma."
    >
      <LoginForm />
    </AuthLayout>
  );
}
