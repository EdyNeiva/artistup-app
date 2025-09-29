

"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth, BankInfo } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Edit, Save, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { validateCPF } from '@/lib/utils';

const formSchema = z.object({
  bankName: z.string().min(2, { message: 'Nome do banco é obrigatório.' }),
  agency: z.string().min(4, { message: 'Agência inválida.' }),
  account: z.string().min(5, { message: 'Conta inválida.' }),
  accountType: z.enum(['corrente', 'poupanca'], { required_error: 'Selecione o tipo de conta.' }),
  cpf: z.string().refine(validateCPF, { message: 'CPF inválido.' }),
});

export function BankAccountForm() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(!user?.bankInfo);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bankName: '',
      agency: '',
      account: '',
      accountType: 'corrente',
      cpf: '',
    },
  });
  
  useEffect(() => {
    if (user?.bankInfo) {
      form.reset(user.bankInfo);
      setIsEditing(false);
    } else {
        setIsEditing(true);
    }
  }, [user, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    if(!user) return;
    setIsLoading(true);
    try {
      await updateUser(user.id, { bankInfo: values });
      toast({
        title: 'Dados bancários salvos!',
        description: 'Suas informações foram atualizadas com sucesso.',
      });
      setIsEditing(false);
    } catch (error: any) {
      toast({
        title: 'Erro ao salvar',
        description: error.message || 'Não foi possível salvar os dados bancários.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (!user) return null;

  if (!isEditing && user.bankInfo) {
    return (
        <div className="space-y-4">
             <Alert variant="default" className="bg-green-500/10 border-green-500/50">
                <AlertTriangle className="h-4 w-4 text-green-500" />
                <AlertTitle className='text-green-400'>Conta Verificada</AlertTitle>
                <AlertDescription>
                   Seus dados estão prontos para receber transferências.
                </AlertDescription>
            </Alert>
            <div className="text-sm">
                <p className="font-medium">{user.bankInfo.bankName}</p>
                <p className="text-muted-foreground">Agência: {user.bankInfo.agency} | Conta: {user.bankInfo.account} ({user.bankInfo.accountType})</p>
                 <p className="text-muted-foreground">CPF: {user.bankInfo.cpf}</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                <Edit className="mr-2 h-4 w-4" />
                Alterar Conta
            </Button>
        </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Alert variant="default" className="bg-yellow-500/10 border-yellow-500/50">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <AlertTitle className='text-yellow-400'>Atenção</AlertTitle>
            <AlertDescription>
                A conta bancária deve estar no mesmo nome e CPF do seu cadastro para que as transferências funcionem.
            </AlertDescription>
        </Alert>

        <FormField
          control={form.control}
          name="bankName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do Banco</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Banco do Brasil" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="agency"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Agência (sem dígito)</FormLabel>
                <FormControl>
                    <Input placeholder="0001" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="account"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Conta com dígito</FormLabel>
                <FormControl>
                    <Input placeholder="12345-6" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="accountType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipo de Conta</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="corrente">Corrente</SelectItem>
                  <SelectItem value="poupanca">Poupança</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="cpf"
          render={({ field }) => (
            <FormItem>
              <FormLabel>CPF do Titular da Conta</FormLabel>
              <FormControl>
                <Input placeholder="000.000.000-00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2">
            <Button type="submit" disabled={isLoading} className='w-full'>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Salvar Conta
            </Button>
            {user.bankInfo && (
                 <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} disabled={isLoading}>
                    Cancelar
                </Button>
            )}
        </div>
      </form>
    </Form>
  );
}
