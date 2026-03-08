// ── Auth Strategy Interface ─────────────────────────────────────

export interface AuthStrategy {
  /** Return headers to attach to every API request. */
  getHeaders(): Record<string, string>;
  /** Optional: refresh an expired token. Only used by AddonAuth. */
  refreshToken?(): Promise<void>;
}

// ── Token Storage Interface ─────────────────────────────────────

export interface TokenStorage {
  getToken(key: string): Promise<string | null>;
  setToken(key: string, token: string, expiresAt?: Date): Promise<void>;
  removeToken(key: string): Promise<void>;
}

// ── In-Memory Token Storage (default) ───────────────────────────

interface StoredToken {
  token: string;
  expiresAt?: Date;
}

export class InMemoryTokenStorage implements TokenStorage {
  private tokens = new Map<string, StoredToken>();

  async getToken(key: string): Promise<string | null> {
    const stored = this.tokens.get(key);
    if (!stored) return null;
    if (stored.expiresAt && stored.expiresAt <= new Date()) {
      this.tokens.delete(key);
      return null;
    }
    return stored.token;
  }

  async setToken(key: string, token: string, expiresAt?: Date): Promise<void> {
    this.tokens.set(key, { token, expiresAt });
  }

  async removeToken(key: string): Promise<void> {
    this.tokens.delete(key);
  }
}

// ── Private API Auth ────────────────────────────────────────────

export interface PrivateAuthConfig {
  type: 'private';
  token: string;
}

export class PrivateAuth implements AuthStrategy {
  private readonly token: string;

  constructor(config: PrivateAuthConfig) {
    this.token = config.token;
  }

  getHeaders(): Record<string, string> {
    return { 'Shoptet-Private-Api-Token': this.token };
  }
}

// ── Addon (OAuth) Auth ──────────────────────────────────────────

export interface AddonAuthConfig {
  type: 'addon';
  /** The eshop domain, e.g. "https://my-shop.myshoptet.com" */
  eshopUrl: string;
  /** The long-lived OAuth access token obtained during addon installation. */
  oauthToken: string;
  /** Optional custom token storage. Defaults to in-memory. */
  tokenStorage?: TokenStorage;
}

export class AddonAuth implements AuthStrategy {
  private readonly eshopUrl: string;
  private readonly oauthToken: string;
  private readonly storage: TokenStorage;
  private accessToken: string | null = null;

  constructor(config: AddonAuthConfig) {
    this.eshopUrl = config.eshopUrl.replace(/\/$/, '');
    this.oauthToken = config.oauthToken;
    this.storage = config.tokenStorage ?? new InMemoryTokenStorage();
  }

  getHeaders(): Record<string, string> {
    if (!this.accessToken) {
      throw new Error(
        'No API access token available. Call initialize() first, or the auto-refresh will handle it on 401.',
      );
    }
    return { 'Shoptet-Access-Token': this.accessToken };
  }

  /** Fetch a new API access token from the eshop's OAuth server. */
  async refreshToken(): Promise<void> {
    const url = `${this.eshopUrl}/action/ApiOAuthServer/getAccessToken`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${this.oauthToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to refresh access token: HTTP ${response.status}`);
    }

    const body = (await response.json()) as {
      access_token: string;
      expires_in?: number;
    };

    this.accessToken = body.access_token;

    const expiresAt = body.expires_in
      ? new Date(Date.now() + body.expires_in * 1000)
      : undefined;

    await this.storage.setToken(`addon:${this.eshopUrl}`, this.accessToken, expiresAt);
  }

  /** Initialize: try to load a stored token or fetch a fresh one. */
  async initialize(): Promise<void> {
    const stored = await this.storage.getToken(`addon:${this.eshopUrl}`);
    if (stored) {
      this.accessToken = stored;
    } else {
      await this.refreshToken();
    }
  }
}

// ── Factory ─────────────────────────────────────────────────────

export type AuthConfig = PrivateAuthConfig | AddonAuthConfig;

export function createAuth(config: AuthConfig): AuthStrategy {
  switch (config.type) {
    case 'private':
      return new PrivateAuth(config);
    case 'addon':
      return new AddonAuth(config);
  }
}
