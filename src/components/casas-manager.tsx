"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CasaFormDialog } from "@/components/casa-form-dialog";
import { casaApi, type Casa, type CasaInput } from "@/lib/api";

const errMsg = (e: unknown) =>
  e instanceof Error ? e.message : "Erro inesperado";

export function CasasManager() {
  const [casas, setCasas] = useState<Casa[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Casa | null>(null);
  const [deleting, setDeleting] = useState<Casa | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCasas(await casaApi.list());
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  async function handleSubmit(data: CasaInput) {
    try {
      if (editing) {
        await casaApi.update(editing.id, data);
        toast.success("Casa atualizada");
      } else {
        await casaApi.create(data);
        toast.success("Casa cadastrada");
      }
      setFormOpen(false);
      await load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    try {
      await casaApi.remove(deleting.id);
      toast.success("Casa excluída");
      setDeleting(null);
      await load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Casas</h1>
        <Button
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus /> Nova casa
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Endereço</TableHead>
            <TableHead>Número</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                Carregando...
              </TableCell>
            </TableRow>
          ) : casas.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                Nenhuma casa cadastrada.
              </TableCell>
            </TableRow>
          ) : (
            casas.map((casa) => (
              <TableRow key={casa.id}>
                <TableCell>{casa.id}</TableCell>
                <TableCell>{casa.endereco}</TableCell>
                <TableCell>{casa.numero}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Editar"
                    onClick={() => {
                      setEditing(casa);
                      setFormOpen(true);
                    }}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Excluir"
                    onClick={() => setDeleting(casa)}
                  >
                    <Trash2 />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <CasaFormDialog
        open={formOpen}
        casa={editing}
        onOpenChange={setFormOpen}
        onSubmit={handleSubmit}
      />

      <AlertDialog
        open={deleting !== null}
        onOpenChange={(o) => !o && setDeleting(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir casa?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleting?.endereco}, {deleting?.numero} será removida
              permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
