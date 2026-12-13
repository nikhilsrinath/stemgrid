/* Google Identity Services (https://accounts.google.com/gsi/client), loaded by src/ui/GoogleSignIn.tsx.
   Only the parts this app uses. Reference: https://developers.google.com/identity/gsi/web/reference/js-reference */

export {};

declare global {
  interface GoogleCredentialResponse {
    /** The ID token: a JWT signed by Google, with the hashed nonce we passed to initialize() in its `nonce` claim. */
    credential: string;
    /** How it was picked: 'btn', 'user_1tap', 'fedcm', 'auto', … */
    select_by: string;
  }

  interface GoogleIdConfiguration {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    nonce?: string;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
    context?: 'signin' | 'signup' | 'use';
    ux_mode?: 'popup' | 'redirect';
    itp_support?: boolean;
    use_fedcm_for_prompt?: boolean;
    use_fedcm_for_button?: boolean;
    login_hint?: string;
    hd?: string;
    log_level?: 'debug' | 'info' | 'warn';
  }

  interface GoogleButtonConfiguration {
    type?: 'standard' | 'icon';
    theme?: 'outline' | 'filled_blue' | 'filled_black';
    size?: 'large' | 'medium' | 'small';
    text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
    shape?: 'rectangular' | 'pill' | 'circle' | 'square';
    logo_alignment?: 'left' | 'center';
    /** In pixels, 200 to 400. */
    width?: number;
    locale?: string;
    click_listener?: () => void;
  }

  interface GoogleAccountsId {
    initialize(config: GoogleIdConfiguration): void;
    /** Shows One Tap. With FedCM the moment-notification callback is deprecated, so this app passes none. */
    prompt(): void;
    renderButton(parent: HTMLElement, options: GoogleButtonConfiguration): void;
    /** Closes One Tap (aborts the FedCM request). */
    cancel(): void;
    disableAutoSelect(): void;
  }

  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
  }
}
