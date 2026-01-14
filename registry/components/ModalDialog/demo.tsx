import { ModalDialog } from "@/registry/components/ModalDialog/component";

export function ModalDialogDemo() {
  return (
    <div className="flex min-h-[140px] items-center justify-center rounded-lg border border-dashed p-6">
      <ModalDialog
        triggerLabel="Abrir modal"
        title="Invitar a un compañero"
        description="Envía una invitación para colaborar en este registro."
        confirmLabel="Enviar invitación"
      >
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>Enviaremos un correo con los detalles de acceso.</p>
          <p>Solo los administradores pueden revocar permisos.</p>
        </div>
      </ModalDialog>
    </div>
  );
}
