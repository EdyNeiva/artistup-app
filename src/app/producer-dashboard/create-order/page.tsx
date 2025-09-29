
"use client";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { CreateGigForm } from "@/components/gigs/CreateGigForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";


export default function CreateOrderPage() {
    return (
        <div className="container mx-auto max-w-2xl py-8">
             <Button asChild variant="outline" className="mb-4">
                <Link href="/producer-dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar ao Dashboard
                </Link>
            </Button>
            <AuthLayout
                title="Criar Novo Pedido"
                description="Descreva o que você precisa e encontre o artista perfeito para seu evento."
            >
                <CreateGigForm />
            </AuthLayout>
        </div>
    );
}
