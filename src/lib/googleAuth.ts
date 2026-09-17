export interface GoogleProfile {
  email: string;
  name: string;
  picture?: string;
  sub: string;
}

interface GoogleIdApi {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential: string }) => void;
  }) => void;
  prompt: () => void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdApi } };
  }
}

const clientId = (import.meta.env as { VITE_GOOGLE_CLIENT_ID?: string }).VITE_GOOGLE_CLIENT_ID;

export function isGoogleConfigured(): boolean {
  return typeof clientId === 'string' && clientId.length > 10;
}

let handler: ((profile: GoogleProfile) => void) | null = null;

export function subscribeGoogleCredential(
  callback: (profile: GoogleProfile) => void,
): () => void {
  handler = callback;
  return () => {
    if (handler === callback) handler = null;
  };
}

let scriptPromise: Promise<void> | null = null;

function loadGoogleScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    if (window.google) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('No se pudo cargar Google Identity Services.'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

function decodeJwtPayload(token: string): GoogleProfile {
  const payload = token.split('.')[1] ?? '';
  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const json = decodeURIComponent(
    atob(padded)
      .split('')
      .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, '0')}`)
      .join(''),
  );
  const parsed = JSON.parse(json) as { email?: string; name?: string; picture?: string; sub?: string };
  if (!parsed.email || !parsed.sub) {
    throw new Error('La respuesta de Google no incluye un perfil válido.');
  }
  return {
    email: parsed.email,
    name: parsed.name ?? parsed.email,
    picture: parsed.picture,
    sub: parsed.sub,
  };
}

export async function requestGoogleSignIn(): Promise<void> {
  if (!isGoogleConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    handler?.({
      email: 'demo.usuario@gmail.com',
      name: 'Demo Google',
      sub: 'demo-google-user',
    });
    return;
  }
  await loadGoogleScript();
  const idApi = window.google?.accounts.id;
  if (!idApi) throw new Error('Google Identity Services no está disponible.');
  idApi.initialize({
    client_id: clientId as string,
    callback: (response) => {
      const profile = decodeJwtPayload(response.credential);
      handler?.(profile);
    },
  });
  idApi.prompt();
}
