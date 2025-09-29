

"use client";

import { useEffect, useMemo, useState } from 'react';
import { useAuth, Transaction } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Banknote, Landmark, Download, TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { BankAccountForm } from '@/components/auth/BankAccountForm';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ArtistWalletPage() {
    const { user, loading, withdrawBalance, getUserTransactions } = useAuth();
    const { toast } = useToast();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [isWithdrawing, setIsWithdrawing] = useState(false);

    useEffect(() => {
        if (user) {
            setTransactions(getUserTransactions(user.id));
        }
    }, [user, getUserTransactions]);

    const currentBalance = useMemo(() => {
        return transactions.reduce((acc, curr) => {
            if(curr.type === 'credit') return acc + curr.amount;
            if(curr.type === 'debit') return acc + curr.amount; // Debits are negative
            return acc;
        }, 0);
    }, [transactions]);

    const handleWithdraw = async (e: React.MouseEvent) => {
        e.preventDefault();
        console.log("Iniciando handleWithdraw...");

        if (isWithdrawing) return;

        // Validações defensivas
        if (!user?.bankInfo) {
            toast({
                title: 'Dados bancários incompletos',
                description: 'Por favor, cadastre sua conta bancária para solicitar uma transferência.',
                variant: 'destructive',
            });
            return;
        }
        if (currentBalance <= 0) {
            toast({
                title: 'Saldo insuficiente',
                description: 'Você não tem saldo para sacar.',
                variant: 'destructive',
            });
            return;
        }

        setIsWithdrawing(true);
        try {
            console.log("Enviando solicitação de saque para o valor de:", currentBalance);
            await withdrawBalance();
            // A toast de sucesso é mostrada dentro da função withdrawBalance
            // e a atualização das transações é acionada por ela.
            if (user) {
                // Força a atualização da UI após o saque
                setTransactions(getUserTransactions(user.id));
            }
        } catch (error: any) {
             console.error("Erro ao solicitar saque:", {
                component: 'ArtistWalletPage',
                userId: user?.id,
                payload: { amount: currentBalance },
                error: error.message,
                stack: error.stack,
                timestamp: new Date().toISOString()
            });
             toast({
                title: '❌ Erro no saque.',
                description: error.message || "Não foi possível processar seu saque. Tente novamente.",
                variant: 'destructive',
            });
        } finally {
            setIsWithdrawing(false);
            console.log("Finalizando handleWithdraw.");
        }
    };

    if (loading) {
        return <div className="flex h-screen w-full items-center justify-center">Carregando...</div>;
    }

    if (!user) {
         return <div className="flex h-screen w-full items-center justify-center">Usuário não encontrado.</div>;
    }

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <header className="max-w-4xl mx-auto mb-8">
                <Button asChild variant="outline">
                    <Link href="/artist-dashboard">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Voltar ao Dashboard
                    </Link>
                </Button>
            </header>

            <main className="max-w-4xl mx-auto space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <Banknote className="w-8 h-8 text-primary" />
                            <div>
                                <CardTitle className="text-2xl font-bold">Minha Carteira</CardTitle>
                                <CardDescription>Seu saldo, histórico de transações e dados bancários.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <Card className='flex flex-col justify-between p-6 bg-muted/50 rounded-lg'>
                           <div className='flex justify-between items-baseline mb-6'>
                                <p className="text-sm text-muted-foreground">SALDO DISPONÍVEL</p>
                                <p className="text-2xl font-bold">R$ {currentBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                            </div>
                            <Button onClick={handleWithdraw} disabled={currentBalance <= 0 || isWithdrawing} className="w-full">
                                {isWithdrawing ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Download className="mr-2 h-4 w-4" />
                                )}
                                {isWithdrawing ? 'Processando...' : 'Solicitar Transferência'}
                            </Button>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className='flex items-center gap-2 text-lg'><Landmark className='w-5 h-5'/> Conta Bancária</CardTitle>
                                <CardDescription>Esta é a conta para onde suas transferências serão enviadas.</CardDescription>
                            </CardHeader>
                            <CardContent>
                               <BankAccountForm />
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Histórico de Transações</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Data</TableHead>
                                    <TableHead>Descrição</TableHead>
                                    <TableHead className="text-right">Valor (R$)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.filter(tx => tx.type === 'credit' || tx.type === 'debit').length > 0 ? transactions.filter(tx => tx.type === 'credit' || tx.type === 'debit').sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime()).map(tx => (
                                    <TableRow key={tx.id}>
                                        <TableCell>{format(parseISO(tx.date), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</TableCell>
                                        <TableCell className='flex items-center gap-2'>
                                            {tx.type === 'credit' 
                                                ? <TrendingUp className="w-4 h-4 text-green-500"/> 
                                                : <TrendingDown className="w-4 h-4 text-red-500" />
                                            }
                                            {tx.description}
                                        </TableCell>
                                        <TableCell className={`text-right font-medium ${tx.type === 'credit' ? 'text-green-500' : 'text-red-500'}`}>
                                            {tx.amount > 0 ? '+' : ''}
                                            {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center">Nenhuma transação encontrada.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
