"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

const typeOptions = [
  { value: "ui", label: "Elemento UI" },
  { value: "layout", label: "Layout" },
  { value: "form", label: "Formulario" },
  { value: "data", label: "Datos" },
  { value: "navigation", label: "Navegación" },
  { value: "feedback", label: "Feedback" }
];

const urgencyOptions = [
  { value: "low", label: "Baja" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "Alta" }
];

export function RequestForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<string | undefined>(undefined);
  const [urgency, setUrgency] = useState("normal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  const resetForm = () => {
    setName("");
    setEmail("");
    setDescription("");
    setType(undefined);
    setUrgency("normal");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    if (!type) {
      toast.error("Selecciona un tipo de componente.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/request-component", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, description, type, urgency })
      });

      const payload = await response.json();

      if (!response.ok) {
        const message = payload?.error || "No se pudo enviar la solicitud";
        toast.error(message);
        return;
      }

      toast.success("Solicitud enviada", {
        description: `ID: ${payload.id}`
      });

      setSuccessId(payload.id);
      resetForm();
    } catch (error) {
      toast.error("Error de red. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successId) {
    return (
      <div className="surface-panel space-y-4 p-6">
        <div>
          <p className="section-label">Solicitud enviada</p>
          <h2 className="text-2xl font-semibold">Gracias por compartir tu idea.</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Guarda este identificador para seguimiento.
          </p>
        </div>
        <div className="rounded-xl border border-dashed border-border/70 bg-muted/30 p-4 text-sm font-semibold">
          ID {successId}
        </div>
        <Button onClick={() => setSuccessId(null)}>
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  return (
    <div className="surface-panel p-6">
      <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del componente</Label>
          <Input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ej. Tarjeta de equipo"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email (opcional)</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="tucorreo@equipo.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe el comportamiento, variantes y contexto de uso"
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Tipo de componente</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un tipo" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Urgencia</Label>
          <Select value={urgency} onValueChange={setUrgency}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una urgencia" />
            </SelectTrigger>
            <SelectContent>
              {urgencyOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar solicitud"}
        </Button>
      </form>
    </div>
  );
}
