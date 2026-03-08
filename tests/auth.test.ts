import { describe, it, expect } from 'vitest';
import {
  PrivateAuth,
  AddonAuth,
  InMemoryTokenStorage,
  createAuth,
} from '../src/client/auth.js';

describe('PrivateAuth', () => {
  it('returns correct header', () => {
    const auth = new PrivateAuth({ type: 'private', token: 'my-token' });
    expect(auth.getHeaders()).toEqual({
      'Shoptet-Private-Api-Token': 'my-token',
    });
  });

  it('has no refreshToken method', () => {
    const auth = new PrivateAuth({ type: 'private', token: 'x' });
    expect(auth.refreshToken).toBeUndefined();
  });
});

describe('InMemoryTokenStorage', () => {
  it('stores and retrieves tokens', async () => {
    const storage = new InMemoryTokenStorage();
    await storage.setToken('key', 'value');
    expect(await storage.getToken('key')).toBe('value');
  });

  it('returns null for missing tokens', async () => {
    const storage = new InMemoryTokenStorage();
    expect(await storage.getToken('missing')).toBeNull();
  });

  it('removes tokens', async () => {
    const storage = new InMemoryTokenStorage();
    await storage.setToken('key', 'value');
    await storage.removeToken('key');
    expect(await storage.getToken('key')).toBeNull();
  });

  it('expires tokens based on expiresAt', async () => {
    const storage = new InMemoryTokenStorage();
    const past = new Date(Date.now() - 1000);
    await storage.setToken('expired', 'val', past);
    expect(await storage.getToken('expired')).toBeNull();
  });

  it('returns valid non-expired tokens', async () => {
    const storage = new InMemoryTokenStorage();
    const future = new Date(Date.now() + 60_000);
    await storage.setToken('valid', 'val', future);
    expect(await storage.getToken('valid')).toBe('val');
  });
});

describe('AddonAuth', () => {
  it('throws when getHeaders called before initialize', () => {
    const auth = new AddonAuth({
      type: 'addon',
      eshopUrl: 'https://test.myshoptet.com',
      oauthToken: 'oauth-token',
    });
    expect(() => auth.getHeaders()).toThrow('No API access token');
  });
});

describe('createAuth factory', () => {
  it('creates PrivateAuth for type=private', () => {
    const auth = createAuth({ type: 'private', token: 'abc' });
    expect(auth).toBeInstanceOf(PrivateAuth);
  });

  it('creates AddonAuth for type=addon', () => {
    const auth = createAuth({
      type: 'addon',
      eshopUrl: 'https://shop.myshoptet.com',
      oauthToken: 'xyz',
    });
    expect(auth).toBeInstanceOf(AddonAuth);
  });
});
