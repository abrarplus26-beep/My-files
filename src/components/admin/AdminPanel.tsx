import { useCallback, useEffect, useState } from 'react';
import type { FirebaseError } from 'firebase/app';
import {
  getRedirectResult,
  onAuthStateChanged,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowLeft,
  Calendar,
  Clock,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, isFirebaseConfigured } from '../../config/firebase';
import { SITE_CONFIG } from '../../data/siteConfig';
import {
  subscribeAdminAvailability,
  subscribeAdminBookings,
  subscribeAdminMessages,
} from '../../services/adminService';
import {
  DEFAULT_AVAILABILITY,
  type AvailabilitySettings,
  type BookingRecord,
  type MessageRecord,
} from '../../types/booking';
import { PortraitImage } from '../ui/PortraitImage';
import { AdminAvailabilityTab } from './AdminAvailabilityTab';
import { AdminBookingsTab } from './AdminBookingsTab';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminLogin } from './AdminLogin';
import { AdminMessagesTab } from './AdminMessagesTab';
import { AdminSettingsTab } from './AdminSettingsTab';
import { ToastStack, type ToastMessage } from './AdminUiPrimitives';

type AdminTabId =
  | 'dashboard'
  | 'messages'
  | 'bookings'
  | 'availability'
  | 'settings';

interface AdminPanelProps {
  onBackToPortfolio: () => void;
}

export function AdminPanel({ onBackToPortfolio }: AdminPanelProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [accessDeniedMessage, setAccessDeniedMessage] = useState<string | null>(
    null,
  );

  const [activeTab, setActiveTab] = useState<AdminTabId>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [availability, setAvailability] =
    useState<AvailabilitySettings>(DEFAULT_AVAILABILITY);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback(
    (text: string, tone: 'info' | 'success' | 'danger' = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [],
  );

  useEffect(() => {
    if (!isFirebaseConfigured() || !auth) {
      setAuthReady(true);
      return;
    }

    void getRedirectResult(auth).catch((error: unknown) => {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as FirebaseError).code ?? '')
          : '';
      if (code === 'auth/unauthorized-domain') {
        setAccessDeniedMessage(
          `Domain "${window.location.hostname}" is not authorized for Google Sign-In. Add it in Firebase Console → Authentication → Settings → Authorized domains.`,
        );
      } else if (code) {
        setAccessDeniedMessage(`Redirect sign-in failed (${code}). Please try again.`);
      }
    });

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setAuthReady(true);
        return;
      }

      const email = currentUser.email?.toLowerCase();
      if (!currentUser.emailVerified || email !== ADMIN_EMAIL.toLowerCase()) {
        const rejectedEmail = currentUser.email ?? 'an unauthorized account';
        await signOut(auth);
        setUser(null);
        setAccessDeniedMessage(
          `Signed in as ${rejectedEmail}. Only the authorized portfolio owner Google account can open this panel.`,
        );
        setAuthReady(true);
        return;
      }

      setAccessDeniedMessage(null);
      setUser(currentUser);
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // Attach real-time Firestore listeners ONLY after auth is ready & admin verified
  useEffect(() => {
    if (!authReady || !user) return;

    const unsubMessages = subscribeAdminMessages(setMessages, () =>
      notify('Unable to sync messages from Firestore.', 'danger'),
    );
    const unsubBookings = subscribeAdminBookings(setBookings, () =>
      notify('Unable to sync bookings from Firestore.', 'danger'),
    );
    const unsubAvailability = subscribeAdminAvailability(setAvailability, () =>
      notify('Unable to sync availability settings.', 'danger'),
    );

    return () => {
      unsubMessages();
      unsubBookings();
      unsubAvailability();
    };
  }, [authReady, user, notify]);

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    setUser(null);
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-[14px] text-[var(--text-secondary)]">
        Checking admin session...
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        accessDeniedMessage={accessDeniedMessage}
        onBackToPortfolio={onBackToPortfolio}
      />
    );
  }

  const newMessagesBadge = messages.filter((m) => m.status === 'New').length;
  const pendingBookingsBadge = bookings.filter(
    (b) => b.status === 'Pending',
  ).length;

  const navItems: Array<{
    id: AdminTabId;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      badge: newMessagesBadge,
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: Calendar,
      badge: pendingBookingsBadge,
    },
    { id: 'availability', label: 'Availability', icon: Clock },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const selectTab = (tab: AdminTabId) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#161617]/95 px-4 py-3 text-white backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 overflow-hidden rounded-full border border-white/25">
            <PortraitImage
              eager
              className="h-full w-full"
              imgClassName="h-full w-full grayscale"
            />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-wide">
            {SITE_CONFIG.brandName} Admin
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileSidebarOpen((prev) => !prev)}
          aria-label={mobileSidebarOpen ? 'Close navigation' : 'Open navigation'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] hover:bg-white/10 cursor-pointer"
        >
          {mobileSidebarOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Apple-Style Carbon Glass Sidebar */}
      <aside
        aria-label="Admin navigation"
        className={`${
          mobileSidebarOpen ? 'fixed inset-y-0 left-0 z-40 flex' : 'hidden'
        } w-72 shrink-0 flex-col justify-between bg-[#161617]/95 p-5 text-white backdrop-blur-2xl border-r border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.28)] lg:sticky lg:top-0 lg:flex lg:h-screen`}
      >
        <div>
          {/* Brand */}
          <div className="flex items-center justify-between pb-5 border-b border-white/12">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 overflow-hidden rounded-full border border-white/25 bg-white/10">
                <PortraitImage
                  eager
                  className="h-full w-full"
                  imgClassName="h-full w-full grayscale"
                />
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] text-[16px] font-bold tracking-wide text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-[11px] text-[#a1a1a6]">Admin Control Panel</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 lg:hidden cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-[12px] px-3.5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#B6FF2E] text-[#121313] shadow-sm'
                      : 'text-white/85 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                        isActive
                          ? 'bg-[#121313] text-[#F4F4F5]'
                          : 'bg-[#6A00F4] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-2 border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="flex w-full items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-[13px] font-medium text-white/85 hover:bg-white/12 hover:text-white cursor-pointer transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>View Public Site</span>
          </button>

          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="flex w-full items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-[13px] font-medium text-white/85 hover:bg-white/12 hover:text-white cursor-pointer transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1280px] w-full mx-auto">
        {activeTab === 'dashboard' && (
          <AdminDashboardTab
            messages={messages}
            bookings={bookings}
            ownerTimeZone={availability.timeZone}
            onSwitchTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'messages' && (
          <AdminMessagesTab
            messages={messages}
            ownerTimeZone={availability.timeZone}
            onNotify={notify}
          />
        )}
        {activeTab === 'bookings' && (
          <AdminBookingsTab
            bookings={bookings}
            ownerTimeZone={availability.timeZone}
            onNotify={notify}
          />
        )}
        {activeTab === 'availability' && (
          <AdminAvailabilityTab availability={availability} onNotify={notify} />
        )}
        {activeTab === 'settings' && (
          <AdminSettingsTab
            user={user}
            messages={messages}
            bookings={bookings}
            availability={availability}
            onSignOut={() => void handleSignOut()}
            onNotify={notify}
          />
        )}
      </main>

      <ToastStack
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }
      />
    </div>
  );
}
