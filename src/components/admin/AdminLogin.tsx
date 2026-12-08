import { useState } from 'react';
import type { FirebaseError } from 'firebase/app';
import {
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { AlertCircle, ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  googleProvider,
  isFirebaseConfigured,
} from '../../config/firebase';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { PortraitImage } from '../ui/PortraitImage';

interface AdminLoginProps {
  accessDeniedMessage: string | null;
  onBackToPortfolio: () => void;
}

function getFirebaseErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as FirebaseError).code ?? '');
  }
  return '';
}

function formatAuthError(code: string, fallbackMessage: string): {
  text: string;
  offerRedirect: boolean;
  offerNewTab: boolean;
} {
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const isInIframe =
    typeof window !== 'undefined' && window.self !== window.top;

  switch (code) {
    case 'auth/unauthorized-domain':
      return {
        text: `Domain "${host}" is not authorized for Firebase Google Sign-In. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`,
        offerRedirect: false,
        offerNewTab: false,
      };
    case 'auth/popup-blocked':
      return {
        text: isInIframe
          ? 'Your browser blocked the sign-in popup inside the embedded preview. Allow popups for this site or open the admin panel in a new tab.'
          : 'Your browser blocked the Google sign-in popup. Allow popups or use redirect sign-in below.',
        offerRedirect: !isInIframe,
        offerNewTab: isInIframe,
      };
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/web-storage-unsupported':
      return {
        text: isInIframe
          ? 'Browser storage or popups are restricted in this embedded frame. Open the admin panel in a full browser tab to sign in.'
          : 'This browser environment blocked popup sign-in. Try redirect sign-in below.',
        offerRedirect: !isInIframe,
        offerNewTab: isInIframe,
      };
    case 'auth/operation-not-allowed':
      return {
        text: 'Google Sign-In is not enabled for this Firebase project. Enable the Google provider in Firebase Console → Authentication → Sign-in method.',
        offerRedirect: false,
        offerNewTab: false,
      };
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        text: 'The Google sign-in popup closed before completing. Please try again, or open the admin panel in a new tab if your browser closed it automatically.',
        offerRedirect: !isInIframe,
        offerNewTab: isInIframe,
      };
    case 'auth/network-request-failed':
      return {
        text: 'Network error while contacting Google Sign-In. Check your connection or ad/tracker blocker and try again.',
        offerRedirect: false,
        offerNewTab: false,
      };
    default:
      return {
        text: code
          ? `Sign-in failed (${code}). ${fallbackMessage}`
          : 'Sign-in could not be completed. Please try again.',
        offerRedirect: false,
        offerNewTab: isInIframe,
      };
  }
}

export function AdminLogin({
  accessDeniedMessage,
  onBackToPortfolio,
}: AdminLoginProps) {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [offerRedirect, setOfferRedirect] = useState(false);
  const [offerNewTab, setOfferNewTab] = useState(false);
  const firebaseReady = isFirebaseConfigured();

  const handleGoogleSignIn = async () => {
    if (!firebaseReady || !auth) return;
    setErrorMsg(null);
    setOfferRedirect(false);
    setOfferNewTab(false);
    setIsSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const email = cred.user.email?.toLowerCase();
      if (!cred.user.emailVerified || email !== ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth);
        setErrorMsg(
          `Signed in as ${cred.user.email ?? 'an unauthorized account'}. Only the authorized portfolio owner Google account can access this panel.`,
        );
      }
    } catch (error) {
      const code = getFirebaseErrorCode(error);
      const fallback =
        error instanceof Error ? error.message : 'Unable to complete sign-in.';
      const formatted = formatAuthError(code, fallback);
      setErrorMsg(formatted.text);
      setOfferRedirect(formatted.offerRedirect);
      setOfferNewTab(formatted.offerNewTab);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleRedirectSignIn = async () => {
    if (!firebaseReady || !auth) return;
    setErrorMsg(null);
    setIsSigningIn(true);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (error) {
      const code = getFirebaseErrorCode(error);
      const fallback =
        error instanceof Error ? error.message : 'Unable to start redirect sign-in.';
      const formatted = formatAuthError(code, fallback);
      setErrorMsg(formatted.text);
      setIsSigningIn(false);
    }
  };

  const visibleError = accessDeniedMessage || errorMsg;

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <GlassCard className="w-full max-w-md p-7 sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--white)] shadow-md bg-[var(--light-blue)]">
            <PortraitImage
              eager
              className="h-full w-full"
              imgClassName="h-full w-full grayscale"
            />
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--navy)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.brandName} Admin Control</span>
          </div>

          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[24px] font-bold text-[var(--text-primary)]">
            Sign in to continue
          </h1>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            Authenticate with your authorized Google account to manage bookings, messages, and availability.
          </p>
        </div>

        {!firebaseReady && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] p-3.5 text-[13px] text-[var(--navy)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Firebase configuration is missing.</span>
          </div>
        )}

        {visibleError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-red-500/35 bg-red-500/12 p-3.5 text-left text-[13px] leading-[1.55] text-[var(--danger-muted)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{visibleError}</span>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <Button
            variant="primary"
            disabled={!firebaseReady || isSigningIn}
            onClick={() => void handleGoogleSignIn()}
            className="w-full"
          >
            {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
          </Button>

          {offerRedirect && (
            <Button
              variant="secondary"
              disabled={!firebaseReady || isSigningIn}
              onClick={() => void handleRedirectSignIn()}
              className="w-full"
            >
              Sign in with Redirect instead
            </Button>
          )}

          {offerNewTab && (
            <a
              href={typeof window !== 'undefined' ? window.location.href : '/admin'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] px-4 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-semibold text-[var(--navy)] hover:bg-[var(--light-blue)] transition-colors"
            >
              <span>Open Admin in New Tab</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <Button
            variant="outline"
            onClick={onBackToPortfolio}
            className="w-full"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}

