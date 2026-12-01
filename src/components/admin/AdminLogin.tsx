import { useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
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

export function AdminLogin({
  accessDeniedMessage,
  onBackToPortfolio,
}: AdminLoginProps) {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const firebaseReady = isFirebaseConfigured();

  const handleGoogleSignIn = async () => {
    if (!firebaseReady || !auth) return;
    setErrorMsg(null);
    setIsSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const email = cred.user.email?.toLowerCase();
      if (!cred.user.emailVerified || email !== ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth);
        setErrorMsg('Access denied. This panel is restricted to the portfolio owner.');
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to complete sign-in.';
      if (!message.includes('popup-closed-by-user')) {
        setErrorMsg('Sign-in could not be completed. Please try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const visibleError = accessDeniedMessage || errorMsg;

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
      <GlassCard className="w-full max-w-md p-7 sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--white)] shadow-md bg-[var(--light-blue)]">
            <PortraitImage eager className="h-full w-full" imgClassName="h-full w-full" />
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
            className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-[#f5c2c2] bg-[#fef2f2] p-3.5 text-[13px] text-[var(--danger-muted)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{visibleError}</span>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <Button
            variant="primary"
            disabled={!firebaseReady || isSigningIn}
            onClick={handleGoogleSignIn}
            className="w-full"
          >
            {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
          </Button>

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
