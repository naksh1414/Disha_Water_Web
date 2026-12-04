export type AuditAction = string;
type Target = { type: string; id?: string; label?: string };

// placeholder until the audit log lands in the next task
export async function audit(_request: Request, _actor: { adminId: string | null; email?: string }, _action: AuditAction, _target?: Target): Promise<void> {}
