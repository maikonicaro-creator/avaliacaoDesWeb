"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Casa, CasaInput } from "@/lib/api";

type Props = {
  open: boolean;
  casa: Casa | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CasaInput) => Promise<void>;
};

export function CasaFormDialog({ open, casa, onOpenChange, onSubmit }: Props) {
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSaving(true);
    try {
      await onSubmit({
        endereco: String(form.get("endereco")).trim(),
        numero: String(form.get("numero")).trim(),
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{casa ? "Editar casa" : "Nova casa"}</DialogTitle>
        </DialogHeader>
        {/* key reinicia os campos a cada troca de casa */}
        <form
          key={casa?.id ?? "new"}
          onSubmit={handleSubmit}
          className="grid gap-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="endereco">Endereço</Label>
            <Input
              id="endereco"
              name="endereco"
              required
              defaultValue={casa?.endereco ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="numero">Número</Label>
            <Input
              id="numero"
              name="numero"
              required
              defaultValue={casa?.numero ?? ""}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
