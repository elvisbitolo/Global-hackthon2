"use client";

import { useState, useContext, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { UserContext } from "@/app/dashboard/layout";
import { LanguageContext } from "@/lib/ai/i18n";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/BackButton";
import DarkModeToggle from "@/components/DarkModeToggle";

function getPasswordStrength(pw) {
  if (!pw) return { level: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 2) return { level: 1, color: "bg-red-500" };
  if (score <= 3) return { level: 2, color: "bg-amber-500" };
  return { level: 3, color: "bg-green-500" };
}

const NOTIFICATION_KEYS = [
  { key: "emailNotifications", labelKey: "settings.emailNotifications", descKey: "settings.emailNotificationsDesc" },
  { key: "orderUpdates", labelKey: "settings.orderUpdates", descKey: "settings.orderUpdatesDesc" },
  { key: "marketAlerts", labelKey: "settings.marketAlerts", descKey: "settings.marketAlertsDesc" },
  { key: "aiRecommendations", labelKey: "settings.aiRecommendationsNotifications", descKey: "settings.aiRecommendationsDesc" },
];

const DEFAULT_NOTIFICATIONS = {
  emailNotifications: true,
  orderUpdates: true,
  marketAlerts: false,
  aiRecommendations: true,
};

export default function SettingsPage() {
  const { user, profile } = useContext(UserContext);
  const { language, setLanguage, t } = useContext(LanguageContext);
  const router = useRouter();
  const supabase = createClient();

  const [toast, setToast] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [changingEmail, setChangingEmail] = useState(false);

  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const [savingNotifications, setSavingNotifications] = useState(false);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwords, setPasswords] = useState({ newPassword: "", confirmPassword: "" });
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const [deleteStep, setDeleteStep] = useState(0);
  const [deleteEmail, setDeleteEmail] = useState("");
  const [deleting, setDeleting] = useState(false);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
      setPhone(profile.phone || "");
    }
  }, [profile]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai_patanisho_notifications");
      if (saved) {
        setNotifications({ ...DEFAULT_NOTIFICATIONS, ...JSON.parse(saved) });
      }
    } catch {}
  }, []);

  async function handleSaveProfile() {
    if (!fullName.trim()) return;
    setSavingProfile(true);
    try {
      const { error } = await supabase
        .from("PROFILE")
        .update({ full_name: fullName.trim(), phone: phone.trim() })
        .eq("id", user.id);
      if (error) throw error;
      showToast(t("settings.profileUpdated"), "success");
    } catch (err) {
      showToast(err.message || t("settings.profileError"), "error");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangeEmail() {
    if (!newEmail.trim() || newEmail.trim() === user.email) return;
    setChangingEmail(true);
    try {
      const { error } = await supabase.auth.updateUser({ email: newEmail.trim() });
      if (error) throw error;
      showToast(t("settings.emailUpdated"), "success");
      setShowEmailForm(false);
      setNewEmail("");
    } catch (err) {
      showToast(err.message || t("settings.emailUpdateError"), "error");
    } finally {
      setChangingEmail(false);
    }
  }

  function handleNotificationToggle(key) {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    try {
      localStorage.setItem("ai_patanisho_notifications", JSON.stringify(updated));
      showToast(t("settings.notificationsSaved"), "success");
    } catch {
      showToast(t("settings.notificationsError"), "error");
    }
  }

  async function handleChangePassword() {
    if (passwords.newPassword.length < 6) {
      showToast(t("settings.passwordTooShort"), "error");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      showToast(t("settings.passwordMismatch"), "error");
      return;
    }
    setChangingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: passwords.newPassword });
      if (error) throw error;
      showToast(t("settings.passwordUpdated"), "success");
      setShowPasswordModal(false);
      setPasswords({ newPassword: "", confirmPassword: "" });
    } catch (err) {
      showToast(err.message || t("settings.profileError"), "error");
    } finally {
      setChangingPassword(false);
    }
  }

  async function handleSignOutAll() {
    setSigningOut(true);
    try {
      const { error } = await supabase.auth.signOut({ scope: "global" });
      if (error) throw error;
      showToast(t("settings.signedOutAll"), "success");
      router.push("/auth/login");
    } catch (err) {
      showToast(err.message || t("settings.signOutError"), "error");
      setSigningOut(false);
      setShowSignOutModal(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleteEmail.trim() !== user.email) {
      showToast(t("settings.emailMismatch"), "error");
      return;
    }
    setDeleting(true);
    try {
      const { error: dbError } = await supabase.from("PROFILE").delete().eq("id", user.id);
      if (dbError) throw dbError;
      const { error: authError } = await supabase.auth.signOut();
      if (authError) throw authError;
      showToast(t("settings.accountDeleted"), "success");
      router.push("/auth/login");
    } catch (err) {
      showToast(err.message || t("settings.deleteError"), "error");
      setDeleting(false);
      setDeleteStep(0);
      setDeleteEmail("");
    }
  }

  const passwordStrength = getPasswordStrength(passwords.newPassword);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6 pb-16">
      <BackButton href="/dashboard" />
      <h1 className="text-2xl font-bold text-gray-900">{t("settings.title")}</h1>

      {toast && (
        <div
          className={`rounded-lg border p-3 text-sm font-medium transition-all ${
            toast.type === "success"
              ? "bg-green-50 text-green-700 border-green-200"
              : toast.type === "error"
                ? "bg-red-50 text-red-700 border-red-200"
                : "bg-blue-50 text-blue-700 border-blue-200"
          }`}
        >
          {toast.message}
        </div>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t("settings.profile")}</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-gray-700">
              {t("settings.fullName")}
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-gray-700">
              {t("settings.phone")}
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0712 345 678"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleSaveProfile}
            disabled={savingProfile || !fullName.trim()}
            className="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            {savingProfile ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {t("settings.saving")}
              </>
            ) : (
              t("settings.updateProfile")
            )}
          </button>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-semibold text-gray-900">{t("settings.emailChangeTitle")}</h2>
        <p className="mb-4 text-sm text-gray-500">{t("settings.emailChangeDesc")}</p>
        <div className="space-y-4">
          <div>
            <label htmlFor="currentEmail" className="mb-1.5 block text-sm font-medium text-gray-700">
              {t("settings.email")}
            </label>
            <input
              id="currentEmail"
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-500"
            />
          </div>
          {showEmailForm && (
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3">
              <label htmlFor="newEmail" className="block text-sm font-medium text-gray-700">
                {t("settings.newEmail")}
              </label>
              <input
                id="newEmail"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="newemail@example.com"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all bg-white"
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleChangeEmail}
                  disabled={changingEmail || !newEmail.trim() || newEmail.trim() === user?.email}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
                >
                  {changingEmail ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {t("settings.saving")}
                    </>
                  ) : (
                    t("settings.changeEmailButton")
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowEmailForm(false); setNewEmail(""); }}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer"
                >
                  {t("settings.cancel")}
                </button>
              </div>
            </div>
          )}
          {!showEmailForm && (
            <button
              type="button"
              onClick={() => setShowEmailForm(true)}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer"
            >
              {t("settings.changeEmailButton")}
            </button>
          )}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-semibold text-gray-900">{t("settings.language")}</h2>
        <p className="mb-4 text-sm text-gray-500">{t("settings.languageDesc")}</p>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="language"
              value="en"
              checked={language === "en"}
              onChange={() => setLanguage("en")}
              className="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-500 accent-green-600"
            />
            <span className="text-sm font-medium text-gray-900">{t("settings.english")}</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="language"
              value="sw"
              checked={language === "sw"}
              onChange={() => setLanguage("sw")}
              className="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-500 accent-green-600"
            />
            <span className="text-sm font-medium text-gray-900">{t("settings.swahili")}</span>
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-semibold text-gray-900">Appearance</h2>
        <p className="mb-4 text-sm text-gray-500">Switch between light and dark mode</p>
        <DarkModeToggle />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t("settings.notifications")}</h2>
        <div className="divide-y divide-gray-100">
          {NOTIFICATION_KEYS.map((item) => (
            <div key={item.key} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{t(item.labelKey)}</p>
                <p className="text-sm text-gray-500">{t(item.descKey)}</p>
              </div>
              <button
                type="button"
                onClick={() => handleNotificationToggle(item.key)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  notifications[item.key] ? "bg-green-600" : "bg-gray-300"
                }`}
                aria-label={t(item.labelKey)}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    notifications[item.key] ? "translate-x-5.5" : "translate-x-0.5"
                  } mt-0.5`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t("settings.security")}</h2>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-gray-900">{t("settings.changePassword")}</p>
              <p className="text-sm text-gray-500">{t("settings.changePasswordDesc")}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowPasswordModal(true)}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer whitespace-nowrap"
            >
              {t("settings.changePassword")}
            </button>
          </div>
          <div className="border-t border-gray-100" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-gray-900">{t("settings.signOutAllSessions")}</p>
              <p className="text-sm text-gray-500">{t("settings.signOutAllDesc")}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowSignOutModal(true)}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer whitespace-nowrap"
            >
              {t("settings.signOutAllButton")}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-red-200 bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-red-600">{t("settings.dangerZone")}</h2>
        <p className="mb-4 text-sm text-gray-500">{t("settings.deleteAccountDesc")}</p>
        <button
          type="button"
          onClick={() => setDeleteStep(1)}
          className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700 cursor-pointer"
        >
          {t("settings.deleteAccount")}
        </button>
      </section>

      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">{t("settings.changePassword")}</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="newPw" className="mb-1.5 block text-sm font-medium text-gray-700">
                  {t("settings.newPassword")}
                </label>
                <div className="relative">
                  <input
                    id="newPw"
                    type={showNewPassword ? "text" : "password"}
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 pr-12 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    {showNewPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {passwords.newPassword && (
                  <div className="mt-2">
                    <div className="flex gap-1.5 mb-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            passwordStrength.level >= i ? passwordStrength.color : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p
                      className={`text-xs font-medium ${
                        passwordStrength.level === 1
                          ? "text-red-600"
                          : passwordStrength.level === 2
                            ? "text-amber-600"
                            : "text-green-600"
                      }`}
                    >
                      {passwordStrength.level === 1
                        ? t("settings.weak")
                        : passwordStrength.level === 2
                          ? t("settings.medium")
                          : t("settings.strong")}
                    </p>
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="confirmPw" className="mb-1.5 block text-sm font-medium text-gray-700">
                  {t("settings.confirmNewPassword")}
                </label>
                <input
                  id="confirmPw"
                  type="password"
                  value={passwords.confirmPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                />
                {passwords.confirmPassword && passwords.newPassword !== passwords.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">{t("settings.passwordMismatch")}</p>
                )}
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => { setShowPasswordModal(false); setPasswords({ newPassword: "", confirmPassword: "" }); }}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                {t("settings.cancel")}
              </button>
              <button
                type="button"
                onClick={handleChangePassword}
                disabled={changingPassword || !passwords.newPassword || !passwords.confirmPassword}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
              >
                {changingPassword ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("settings.saving")}
                  </>
                ) : (
                  t("settings.updatePassword")
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {showSignOutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-2 text-lg font-semibold text-gray-900">{t("settings.signOutAllConfirmTitle")}</h3>
            <p className="text-sm text-gray-500">{t("settings.signOutAllConfirmDesc")}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSignOutModal(false)}
                disabled={signingOut}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                {t("settings.cancel")}
              </button>
              <button
                type="button"
                onClick={handleSignOutAll}
                disabled={signingOut}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
              >
                {signingOut ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("common.loading")}
                  </>
                ) : (
                  t("settings.signOutAllButton")
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteStep > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            {deleteStep === 1 && (
              <>
                <h3 className="mb-2 text-lg font-semibold text-red-600">{t("settings.deleteConfirmTitle")}</h3>
                <p className="text-sm text-gray-500">{t("settings.deleteConfirmDesc")}</p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeleteStep(0)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    {t("settings.cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteStep(2)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
                  >
                    {t("settings.deleteConfirmButton")}
                  </button>
                </div>
              </>
            )}
            {deleteStep === 2 && (
              <>
                <h3 className="mb-2 text-lg font-semibold text-red-600">{t("settings.typeEmailToConfirm")}</h3>
                <p className="mb-4 text-sm text-gray-500">
                  {t("settings.email")}: <span className="font-medium text-gray-700">{user?.email}</span>
                </p>
                <input
                  type="email"
                  value={deleteEmail}
                  onChange={(e) => setDeleteEmail(e.target.value)}
                  placeholder={t("settings.enterYourEmail")}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all"
                />
                {deleteEmail && deleteEmail !== user?.email && (
                  <p className="mt-1 text-xs text-red-600">{t("settings.emailMismatch")}</p>
                )}
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => { setDeleteStep(0); setDeleteEmail(""); }}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    {t("settings.cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={deleting || deleteEmail !== user?.email}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
                  >
                    {deleting ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {t("settings.deletingAccount")}
                      </>
                    ) : (
                      t("settings.permanentlyDelete")
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
