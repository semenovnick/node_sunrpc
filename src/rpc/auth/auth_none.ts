import { AUTH, AUTH_NULL } from "./auth";

export function authnone_create(): AUTH {
  return AUTH_NULL;
}
