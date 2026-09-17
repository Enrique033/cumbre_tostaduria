import type { StoredUser } from '../types/auth';
import {
  clearSession,
  findUserByEmail,
  getUserById,
  hashPassword,
  randomSalt,
  saveUser,
  setSessionUserId,
  uid,
  updateUser,
} from './auth';

/** Error de autenticación con mensaje apto para mostrar al usuario. */
export class AuthError extends Error {}

/** Quita las credenciales de un usuario antes de exponerlo. */
export function toAuthUser(user: StoredUser): Omit<StoredUser, 'credential'> {
  const { credential: _credential, ...publicUser } = user;
  return publicUser;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

/** Crea una cuenta local y abre la sesión. */
export async function register({ name, email, password }: RegisterInput): Promise<StoredUser> {
  const normalized = email.trim().toLowerCase();
  if (findUserByEmail(normalized)) {
    throw new AuthError('Ya existe una cuenta con ese correo.');
  }
  const salt = randomSalt();
  const user: StoredUser = {
    id: uid('usr'),
    email: normalized,
    name: name.trim(),
    provider: 'local',
    createdAt: new Date().toISOString(),
    credential: { salt, hash: await hashPassword(password, salt) },
  };
  saveUser(user);
  setSessionUserId(user.id);
  return user;
}

/** Inicia sesión con correo y contraseña verificando el hash. */
export async function login(email: string, password: string): Promise<StoredUser> {
  const user = findUserByEmail(email);
  if (!user || !user.credential) {
    throw new AuthError('Correo o contraseña incorrectos.');
  }
  const hash = await hashPassword(password, user.credential.salt);
  if (hash !== user.credential.hash) {
    throw new AuthError('Correo o contraseña incorrectos.');
  }
  setSessionUserId(user.id);
  return user;
}

/** Crea o vincula la cuenta a partir de un perfil de Google y abre sesión. */
export async function loginWithGoogleProfile(profile: {
  email: string;
  name: string;
  picture?: string;
}): Promise<StoredUser> {
  const email = profile.email.trim().toLowerCase();
  let user = findUserByEmail(email);
  if (!user) {
    user = {
      id: uid('usr'),
      email,
      name: profile.name,
      provider: 'google',
      avatar: profile.picture,
      createdAt: new Date().toISOString(),
    };
    saveUser(user);
  } else if (user.provider !== 'google' || (profile.picture && !user.avatar)) {
    user = updateUser(user.id, {
      provider: 'google',
      avatar: profile.picture ?? user.avatar,
    }) as StoredUser;
  }
  setSessionUserId(user.id);
  return user;
}

/** Cierra la sesión actual. */
export function logout(): void {
  clearSession();
}

/** Cambia la contraseña verificando la actual. */
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const user = getUserById(userId);
  if (!user || !user.credential) {
    throw new AuthError('Tu cuenta usa Google y no tiene contraseña local.');
  }
  const currentHash = await hashPassword(currentPassword, user.credential.salt);
  if (currentHash !== user.credential.hash) {
    throw new AuthError('La contraseña actual no es correcta.');
  }
  const salt = randomSalt();
  updateUser(user.id, { credential: { salt, hash: await hashPassword(newPassword, salt) } });
}
