import { useState } from 'react';
import { Lead } from '@/types/lead';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Mail, Phone, Building2, TrendingUp, FileText, Users, Eye, Trash2, Layers, Kanban } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { leadsApi } from '@/services/api';

interface LeadCardProps {
  lead: Lead;
  onLeadUpdate: (updatedLead: Lead) => void;
  onViewDetails: (lead: Lead) => void;
  onLeadDelete: (leadId: string) => void;
}

export function LeadCard({ lead, onLeadUpdate, onViewDetails, onLeadDelete }: LeadCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const handleToggleStatus = async () => {
    setIsUpdating(true);
    try {
      await leadsApi.toggleLeadStatus(lead.id);
      onLeadUpdate({ ...lead, ativo: !lead.ativo });
      toast({
        title: "Status atualizado",
        description: `Lead ${!lead.ativo ? 'ativado' : 'desativado'} com sucesso.`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status do lead.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteLead = async () => {
    setIsDeleting(true);
    try {
      await leadsApi.deleteLead(lead.id);
      onLeadDelete(lead.id);
      toast({
        title: "Lead excluído",
        description: "Lead foi excluído com sucesso.",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível excluir o lead.",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const kanbanStatus = [
    { id: '1', label: 'Novo Lead', isNew: true, color: 'bg-green-100 text-green-800 rounded-sm px-2 py-1 text-xs' },
    { id: '2', label: 'Contato Realizado', isNew: false, color: 'bg-yellow-100 text-yellow-800 rounded-sm px-2 py-1 text-xs' },
    { id: '3', label: 'Em Negociação', isNew: false, color: 'bg-blue-100 text-blue-800 rounded-sm px-2 py-1 text-xs' },
    { id: '4', label: 'Finalizado', isNew: false, color: 'bg-purple-100 text-purple-800 rounded-sm px-2 py-1 text-xs' },
    { id: '5', label: 'Pausado', isNew: false, color: 'bg-purple-100 text-purple-800 rounded-sm px-2 py-1 text-xs' },
  ]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatPhone = (phone: string | undefined | null) => {
    if (!phone) return 'Telefone não informado';
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  return (
    <Card className="group relative bg-gradient-card border-border hover:border-primary/20 transition-all duration-300 hover:shadow-card hover:shadow-primary/10 animate-fade-in">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-foreground truncate">{lead.nome}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Mail className="h-3 w-3 text-muted-foreground" />
              <span className="text-sm text-muted-foreground truncate">{lead.email}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Layers className="h-3 w-3 text-muted-foreground" />
              <span className="text-sm text-muted-foreground truncate">{lead.empresa}</span>
            </div>
            <div className='flex items-center gap-2 mt-1 w-[60%]'>
              <Kanban className="h-3 w-3 text-muted-foreground" />
              <p className={kanbanStatus.find(status => status.id === String(lead.kanban))?.color}>
                {kanbanStatus.find(status => status.id === String(lead.kanban))?.label || 'Sem status'}
              </p>
            </div>
          </div>
          <Badge
            variant={lead.ativo ? 'active' : 'inactive'}
            onClick={handleToggleStatus}
            className={isUpdating ? 'opacity-50' : ''}
          >
            {lead.ativo ? 'Ativo' : 'Inativo'}
          </Badge>
        </div>
      </CardHeader>

      <hr className="border-border my-2" />

      <CardContent className="space-y-4 pt-2">
        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-foreground">{formatPhone(lead.telefone)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-foreground truncate">{lead.segmento}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {lead.faturamento}
            </span>
            <span className="text-xs text-muted-foreground">/ ano</span>
          </div>
        </div>

        {/* {lead.id_consultor && (
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">Consultor: {lead.id_consultor}</span>
          </div>
        )} */}

        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onViewDetails(lead)}
            variant="outline"
            size="sm"
            className="flex-1 group-hover:border-primary/50 transition-colors"
          >
            <Eye className="mr-2 h-4 w-4" />
            Ver detalhes
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                className="px-3"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-border">
              <AlertDialogHeader>
                <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  Tem certeza que deseja excluir o lead <strong>{lead.nome}</strong>?
                  Esta ação não pode ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteLead}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Excluindo...' : 'Excluir'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}