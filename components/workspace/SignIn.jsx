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
  ArrowRightEndOnRectangleIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  PlayCircleIcon,
} from "@heroicons/react/24/outline";
import { signInWithPassword } from "@/app/sign-in/actions";
import SkyClouds from "./SkyClouds";

/** Only same-site paths, so the link can't send people elsewhere. */
const safeFrom = (from) => (from && from.startsWith("/") && !from.startsWith("//") ? from : "/");

// Sign-in for the team: one shared account, so only its password. Set it with scripts/set-password.mjs.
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
    <VStack data-sign-in="">
      <SkyClouds />

      <HStack gap={2} vAlign="center" padding={6} data-sign-in-brand="">
        <Icon icon={PlayCircleIcon} size="md" color="accent" />
        <Text weight="semibold">YT Plan</Text>
      </HStack>

      <VStack hAlign="center" vAlign="center" padding={6} data-sign-in-stage="">
        <VStack gap={6} data-sign-in-card="">
          <VStack gap={3} hAlign="center">
            <HStack hAlign="center" vAlign="center" data-sign-in-badge="">
              <Icon icon={ArrowRightEndOnRectangleIcon} size="md" color="accent" />
            </HStack>
            <Heading level={1}>Welcome back</Heading>
            <Text color="secondary">
              Enter the team password.
            </Text>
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
      </VStack>
    </VStack>
  );
}
