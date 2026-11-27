"use client";

import { LogIn } from "lucide-react";
import { useState } from "react";
import { AuthShell, Field, PasswordField, SwitchLink } from "@/components/AuthForm";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import type { DictKey } from "@/lib/i18n";

export default function LoginPage() {
  const { t } = useApp();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<DictKey | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!email.trim() || !password) {
      setError("required");
      return;
    }
    setBusy(true);
    setError(null);
    const err = await login(email, password);
    // 성공하면 AuthShell이 원래 페이지로 이동시킨다.
    if (err) {
      setError(err);
      setPassword("");
    }
    setBusy(false);
  }

  return (
    <AuthShell
      icon={LogIn}
      title={t("login")}
      desc={t("loginDesc")}
      error={error}
      busy={busy}
      submitLabel={t("login")}
      onSubmit={submit}
      footer={
        <>
          {t("noAccount")} <SwitchLink href="/signup">{t("signup")}</SwitchLink>
        </>
      }
    >
      <Field
        label={t("loginId")}
        type="text"
        inputMode="email"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <PasswordField
        label={t("password")}
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </AuthShell>
  );
}
