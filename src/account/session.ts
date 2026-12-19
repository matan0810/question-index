import { displayName } from '../../shared/account';
import { readSaved, readStored, writeStored } from '../hooks/storage';
import { SAVED } from '../utils/savedKeys';

/** The account signed in on this device: its session token and the first name it shows. */
export interface Account {
  token: string;
  name: string;
}

const TOKEN = /^[\w-]{20,100}$/;

export function parseAccount(value: unknown): Account | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const token = 'token' in value ? value.token : undefined;
  const name = 'name' in value ? value.name : undefined;
  if (typeof token !== 'string' || !TOKEN.test(token)) return undefined;
  return { token, name: displayName(name) };
}

export const readAccount = (): Account | undefined =>
  readStored(readSaved(SAVED.account), undefined, parseAccount);

export const saveAccount = (account: Account | undefined): void =>
  writeStored(SAVED.account, account);

/** The letter in the account's circle: the name's first, or a plain mark without one. */
export const initial = (name: string): string => [...name.trim()][0]?.toUpperCase() ?? '•';
