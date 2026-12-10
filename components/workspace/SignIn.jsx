"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import {
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  PlayCircleIcon,
} from "@heroicons/react/24/outline";
import { signInWithPassword } from "@/app/sign-in/actions";

/** Only same-site paths, so the link can't send people elsewhere. */
const safeFrom = (from) => (from && from.startsWith("/") && !from.startsWith("//") ? from : "/");

// Sign-in for the team, plain and quiet: one shared account, so only its password. Set it with scripts/set-password.mjs.
export default function SignIn() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [isShown, setIsShown] = useState(false);
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError("Enter the password.");
      return;
    }
    setError("");
    setIsBusy(true);
    const res = await signInWithPassword(password).catch(() => ({ error: "Couldn't sign in. Try again in a moment." }));
    setIsBusy(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    router.replace(safeFrom(params.get("from")));
    router.refresh();
  };

  return (
    <VStack hAlign="center" vAlign="center" padding={6} data-sign-in="">
      <VStack gap={10} data-sign-in-column="">
        <VStack gap={4} hAlign="center">
          <Icon icon={PlayCircleIcon} size="lg" color="accent" />
          <VStack gap={1} hAlign="center">
            <Heading level={1}>YT Plan</Heading>
            <Text color="secondary">Enter the team password to continue.</Text>
          </VStack>
        </VStack>

          <form onSubmit={submit} noValidate>
            <VStack gap={3}>
              <HStack data-sign-in-password="">
                <TextInput
                  label="Password"
                  isLabelHidden
                  placeholder="Password"
                  type={isShown ? "text" : "password"}
                  autoComplete="current-password"
                  startIcon={LockClosedIcon}
                  autoCapitalize="none"
                  hasAutoCorrect={false}
                  hasSpellCheck={false}
                  hasAutoFocus
                  value={password}
                  onChange={setPassword}
                  width="100%"
                />
                <IconButton
                  icon={<Icon icon={isShown ? EyeSlashIcon : EyeIcon} size="sm" />}
                  label={isShown ? "Hide password" : "Show password"}
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsShown((v) => !v)}
                />
              </HStack>
              {error && (
                <Text type="supporting" data-sign-in-error="">
                  {error}
                </Text>
              )}
              <Button type="submit" variant="primary" label="Sign in" isLoading={isBusy} width="100%" />
            </VStack>
          </form>
      </VStack>

      <Text type="supporting" color="secondary" data-sign-in-foot="">
        Xpro IT
      </Text>
    </VStack>
  );
}
