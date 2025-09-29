

"use client";

import { Gig } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Calendar, Clock, MapPin, MessageCircle, Wallet, Info, ArrowRight } from "lucide-react";
import { format, formatDistanceToNow, isPast } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Button } from "../ui/button";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";


interface GigCardProps {
    gig: Gig;
    actions?: React.ReactNode;
    proposalsCount?: number;
}

export function GigCard({ gig, actions, proposalsCount }: GigCardProps) {
    const { user } = useAuth();
    
    const gigStatusMap: {[key in Gig['status']]: {label: string, className: string}} = {
        'Aberto': { label: 'Aberto para propostas', className: 'bg-yellow-500/20 text-yellow-200' },
        'Aguardando Pagamento': { label: 'Aguardando Pagamento', className: 'bg-orange-500/20 text-orange-300' },
        'Confirmado': { label: 'Confirmado', className: 'bg-blue-500/20 text-blue-300' },
        'Em andamento': { label: 'Em Andamento', className: 'bg-teal-500/20 text-teal-300' },
        'Concluído': { label: 'Concluído', className: 'bg-green-500/20 text-green-300' },
        'Cancelado': { label: 'Cancelado', className: 'bg-red-500/20 text-red-400' },
    };

    const statusInfo = gigStatusMap[gig.status];
    const deadlineDate = new Date(gig.deadline);
    const isExpired = isPast(deadlineDate);
    const deadlineText = isExpired 
        ? `Encerrado ${formatDistanceToNow(deadlineDate, { addSuffix: true, locale: ptBR })}`
        : `Encerra em ${formatDistanceToNow(deadlineDate, { addSuffix: false, locale: ptBR })}`;

    const canAccessChat = user && gig.status === 'Confirmado' && (user.id === gig.producerId || proposalsCount !== undefined);
    const isArtistViewing = user?.accountType === 'artista' || (user?.accountType === 'hibrido' && user.id !== gig.producerId);
    const isProducerViewing = user?.id === gig.producerId;


    const calculateArtistEarnings = (budget: number) => {
        const platformCommissionRate = 0.08; // 8%
        const paymentGatewayRate = 0.0499; // 4.99% (simulação Mercado Pago)

        const platformFee = budget * platformCommissionRate;
        const gatewayFee = budget * paymentGatewayRate;
        const netEarnings = budget - platformFee - gatewayFee;

        return {
            net: netEarnings,
            platformFee,
            gatewayFee
        };
    };

    const earnings = calculateArtistEarnings(gig.budget);

    const budgetDisplay = isArtistViewing 
        ? { value: earnings.net, label: "Valor Líquido Estimado" }
        : { value: gig.budget, label: "Orçamento" };

    return (
        <Card className="w-full overflow-hidden">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-bold">{gig.title}</CardTitle>
                        <CardDescription>
                            <Badge variant="outline" className="mr-2">{gig.artistType}</Badge>
                            {isProducerViewing && proposalsCount !== undefined && <span className="text-sm text-primary font-medium">{proposalsCount} {proposalsCount === 1 ? 'Proposta recebida' : 'Propostas recebidas'}</span>}
                        </CardDescription>
                    </div>
                     <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground border-t pt-4">
                 <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4"/>
                    <span>{format(new Date(gig.eventDate), "eeee, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4"/>
                    <span>{gig.location}</span>
                 </div>
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4"/>
                    <span>{budgetDisplay.label}: R$ {budgetDisplay.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                     {isArtistViewing && (
                       <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Info className="w-4 h-4 cursor-pointer text-muted-foreground" />
                                </TooltipTrigger>
                                <TooltipContent>
                                    <div className="p-1 text-xs">
                                        <p><strong>Valor Bruto:</strong> R$ {gig.budget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        <p><strong>Comissão (8%):</strong> - R$ {earnings.platformFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        <p><strong>Taxa Pagamento (4.99%):</strong> - R$ {earnings.gatewayFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        <hr className="my-1 border-border" />
                                        <p><strong>Total Líquido:</strong> R$ {earnings.net.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                    </div>
                                </TooltipContent>
                            </Tooltip>
                       </TooltipProvider>
                    )}
                 </div>
                 <p className="pt-2 text-foreground/90">{gig.description}</p>
            </CardContent>
            <CardFooter className="flex-col items-start bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground w-full justify-between">
                     <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>Prazo para propostas: {deadlineText}</span>
                     </div>
                </div>
                {actions && <div className="w-full mt-4">{actions}</div>}

                {isProducerViewing && gig.status === 'Aberto' && (
                    <Button asChild className="w-full mt-4">
                        <Link href={`/producer-dashboard/proposals/${gig.id}`}>
                            Ver Propostas  <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                )}
                 {canAccessChat && (
                    <Button asChild className="w-full mt-4">
                        <Link href={`/chat/${gig.id}`}>
                            <MessageCircle className="mr-2 h-4 w-4" />
                            Acessar Chat
                        </Link>
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}
