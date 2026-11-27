"use client";

import { UserPlus } from "lucide-react";
import { useState } from "react";
import { AuthShell, Field, PasswordField, SwitchLink } from "@/components/AuthForm";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import type { DictKey } from "@/lib/i18n";

// 서버(src/lib/auth.ts)와 같은 규칙. 최종 검증은 서버가 한다.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongEnough = (p: string) => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p);

export default function SignupPage() {
  const { t } = useApp();
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<DictKey | null>(null);
  const [busy, setBusy] = useState(false);

  function check(): DictKey | null {
    if (!email.trim() || !nickname.trim() || !password || !confirm) return "required";
    if (!EMAIL_RE.test(email.trim())) return "errInvalidEmail";
    const nick = nickname.trim();
    if (nick.length < 2 || nick.length > 20) return "errInvalidNickname";
    if (!strongEnough(password)) return "errWeakPassword";
    if (password !== confirm) return "errPasswordMismatch";
    return null;
  }

  async function submit() {
    const invalid = check();
    if (invalid) {
      setError(invalid);
      return;
    }
    setBusy(true);
    setError(null);
    const err = await signup({ email, nickname, password });
    if (err) setError(err);
    setBusy(false);
  }

  return (
    <AuthShell
      icon={UserPlus}
      title={t("signup")}
      desc={t("signupDesc")}
      error={error}
      busy={busy}
      submitLabel={t("signup")}
      onSubmit={submit}
      footer={
        <>
          {t("haveAccount")} <SwitchLink href="/login">{t("login")}</SwitchLink>
        </>
      }
    >
      <Field
        label={t("email")}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        label={t("nickname")}
        hint={t("nicknameRule")}
        autoComplete="nickname"
        maxLength={20}
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <PasswordField
        label={t("password")}
        hint={t("passwordRule")}
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <PasswordField
        label={t("passwordConfirm")}
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
    </AuthShell>
  );
}
