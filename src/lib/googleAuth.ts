/**
 * Google Identity Services (GIS) & OAuth 2.0 Integration
 * Provides Google One-Tap, Google Sign-In button rendering, and OAuth 2.0 popup authentication
 * for rider login on Swastik Cab.
 */

export interface GoogleCredentialResponse {
  credential?: string;
  select_by?: string;
  clientId?: string;
}

export interface GoogleJwtPayload {
  iss?: string;
  nbf?: number;
  aud?: string;
  sub: string;
  email: string;
  email_verified?: boolean;
  name: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
  iat?: number;
  exp?: number;
}

export interface GoogleAuthUser {
  email: string;
  name: string;
  avatarUrl?: string;
  googleId: string;
}

export interface GoogleOAuthTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  error?: string;
  error_description?: string;
}

export const GOOGLE_CLIENT_ID_STORAGE_KEY = 'swastik_google_client_id';
export const DEFAULT_GOOGLE_CLIENT_ID = '160633802522-il51mrsge8sa65u84nkgputd7bjr7tvu.apps.googleusercontent.com';

/**
 * Checks if a client ID string is a placeholder or invalid default.
 */
export function isPlaceholderClientId(id?: string): boolean {
  if (!id || typeof id !== 'string') return true;
  const trimmed = id.trim().toLowerCase();
  if (!trimmed) return true;
  if (
    trimmed.includes('your-client-id') ||
    trimmed.includes('your_google_client_id') ||
    trimmed.includes('your-google-client-id') ||
    trimmed.includes('example.com') ||
    trimmed.includes('placeholder')
  ) {
    return true;
  }
  return false;
}

/**
 * Retrieves the configured Google OAuth 2.0 Client ID.
 * Looks in Vite env variable VITE_GOOGLE_CLIENT_ID first,
 * then checks localStorage for dynamic runtime configuration.
 * Falls back to DEFAULT_GOOGLE_CLIENT_ID.
 */
export function getGoogleClientId(): string {
  const envId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID;
  if (envId && typeof envId === 'string' && !isPlaceholderClientId(envId)) {
    return envId.trim();
  }
  try {
    const localId = localStorage.getItem(GOOGLE_CLIENT_ID_STORAGE_KEY);
    if (localId && typeof localId === 'string' && !isPlaceholderClientId(localId)) {
      return localId.trim();
    }
  } catch {}
  return DEFAULT_GOOGLE_CLIENT_ID;
}

/**
 * Saves a custom Google Client ID in local storage for development/runtime testing.
 */
export function setGoogleClientId(clientId: string): void {
  try {
    if (clientId.trim() && !isPlaceholderClientId(clientId)) {
      localStorage.setItem(GOOGLE_CLIENT_ID_STORAGE_KEY, clientId.trim());
    } else {
      localStorage.removeItem(GOOGLE_CLIENT_ID_STORAGE_KEY);
    }
  } catch {}
}

/**
 * Decodes the base64url-encoded JWT credential returned by Google Identity Services.
 */
export function decodeGoogleJwt(credential: string): GoogleJwtPayload | null {
  try {
    const parts = credential.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload) as GoogleJwtPayload;
  } catch (error) {
    console.error('[GoogleAuth] Failed to decode Google JWT:', error);
    return null;
  }
}

/**
 * Checks if the Google Identity Services client script has completed loading.
 */
export function isGoogleGsiAvailable(): boolean {
  return typeof window !== 'undefined' && !!(window as any).google?.accounts;
}

/**
 * Waits for the Google Identity Services client to load with a timeout.
 */
export function waitForGoogleScript(timeoutMs = 4000): Promise<boolean> {
  if (isGoogleGsiAvailable()) return Promise.resolve(true);

  return new Promise((resolve) => {
    const start = Date.now();
    const interval = setInterval(() => {
      if (isGoogleGsiAvailable()) {
        clearInterval(interval);
        resolve(true);
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(interval);
        resolve(false);
      }
    }, 100);
  });
}

/**
 * Initializes Google Identity Services (Sign-In with Google / One Tap).
 */
export function initGoogleIdentity(
  clientId: string,
  onSuccess: (user: GoogleAuthUser) => void,
  onError?: (err: string) => void
): boolean {
  if (!isGoogleGsiAvailable() || !clientId || isPlaceholderClientId(clientId)) return false;

  try {
    const google = (window as any).google;
    google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: GoogleCredentialResponse) => {
        if (!response.credential) {
          onError?.('No credential returned by Google.');
          return;
        }
        const payload = decodeGoogleJwt(response.credential);
        if (!payload || !payload.email) {
          onError?.('Failed to parse user details from Google token.');
          return;
        }
        onSuccess({
          email: payload.email,
          name: payload.name || payload.email.split('@')[0],
          avatarUrl: payload.picture,
          googleId: payload.sub,
        });
      },
      auto_select: false,
      cancel_on_tap_outside: true,
      context: 'signin',
      itp_support: true,
    });
    return true;
  } catch (err: any) {
    console.error('[GoogleAuth] Init failed:', err);
    onError?.(err?.message || 'Failed to initialize Google Sign-In.');
    return false;
  }
}

/**
 * Prompts Google One Tap if configured.
 */
export function promptGoogleOneTap(): void {
  if (!isGoogleGsiAvailable()) return;
  try {
    const google = (window as any).google;
    google?.accounts?.id?.prompt((notification: any) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        console.debug('[GoogleAuth] One-Tap dismissed or not displayed:', notification.getNotDisplayedReason?.());
      }
    });
  } catch (err) {
    console.warn('[GoogleAuth] One-Tap prompt error:', err);
  }
}

/**
 * Disables Google auto-select on user logout.
 */
export function disableGoogleAutoSelect(): void {
  if (!isGoogleGsiAvailable()) return;
  try {
    const google = (window as any).google;
    google?.accounts?.id?.disableAutoSelect();
  } catch (err) {
    console.warn('[GoogleAuth] Disable auto-select error:', err);
  }
}

/**
 * Renders the official Google Sign-In button into a specified container.
 */
export function renderGoogleButton(
  container: HTMLElement,
  options?: Record<string, any>
): void {
  if (!isGoogleGsiAvailable() || !container) return;
  try {
    const google = (window as any).google;
    google.accounts.id.renderButton(container, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'rectangular',
      logo_alignment: 'left',
      width: container.offsetWidth ? Math.min(container.offsetWidth, 400) : 340,
      ...options,
    });
  } catch (err) {
    console.error('[GoogleAuth] Failed to render Google button:', err);
  }
}

/**
 * Triggers an OAuth 2.0 popup for Google authentication.
 * Requests profile and email scopes, then fetches standard OpenID userinfo.
 * Designed to execute synchronously within user click event to prevent browser popup blockers.
 */
export function triggerGoogleOAuthPopup(
  clientId: string,
  onSuccess: (user: GoogleAuthUser) => void,
  onError: (err: string) => void
): void {
  if (!isGoogleGsiAvailable()) {
    onError('Google Identity Services script is still loading. Please check your connection or try again.');
    return;
  }

  if (!clientId || isPlaceholderClientId(clientId)) {
    onError('Please configure a valid Google Client ID.');
    return;
  }

  try {
    const google = (window as any).google;
    if (!google?.accounts?.oauth2) {
      onError('Google OAuth 2.0 module is not ready.');
      return;
    }

    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'openid email profile',
      callback: async (tokenResponse: GoogleOAuthTokenResponse) => {
        if (tokenResponse.error) {
          if (tokenResponse.error === 'access_denied') {
            onError('Google Sign-In was cancelled.');
          } else {
            onError(tokenResponse.error_description || tokenResponse.error);
          }
          return;
        }

        if (!tokenResponse.access_token) {
          onError('Did not receive an access token from Google.');
          return;
        }

        try {
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          });

          if (!res.ok) {
            throw new Error(`Google UserInfo API returned status ${res.status}`);
          }

          const info = await res.json();
          if (!info.email) {
            throw new Error('Google did not return an email address.');
          }

          onSuccess({
            email: info.email,
            name: info.name || info.email.split('@')[0],
            avatarUrl: info.picture,
            googleId: info.sub,
          });
        } catch (fetchErr: any) {
          console.error('[GoogleAuth] Userinfo fetch error:', fetchErr);
          onError(fetchErr.message || 'Failed to retrieve profile from Google.');
        }
      },
      error_callback: (err: any) => {
        if (err?.type === 'popup_closed') {
          onError('Google Sign-In popup was closed before completing authentication.');
        } else {
          onError(err?.message || 'Google Sign-In popup could not open. Please ensure popups are allowed for this site.');
        }
      },
    });

    // Synchronously open popup in the gesture stack with prompt: 'consent select_account'
    // to guarantee Google shows the account chooser and the info consent screen (Cancel / Continue)
    tokenClient.requestAccessToken({ prompt: 'consent select_account' });
  } catch (err: any) {
    console.error('[GoogleAuth] Error starting OAuth flow:', err);
    onError(err?.message || 'Failed to trigger Google Authentication.');
  }
}
