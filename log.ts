/** Tiny output formatting helpers for the entry program. */

export function countLabel(text: string): string {
  return `length: ${text.length}`;
}

export function quote(text: string): string {
  return `"${text}"`;
}

export function status(ok: boolean, name: string): string {
  return ok ? `ok - ${name}` : `FAIL - ${name}`;
}
