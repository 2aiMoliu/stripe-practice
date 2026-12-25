"use client";

import { useActionState } from "react";
import type { AuthState } from "@/app/actions";
import {
  Button,
  ControlAndLabel,
  Input,
  Stack,
  Text,
} from "@/components/elanor-client";

type AuthAction = (state: AuthState, formData: FormData) => Promise<AuthState>;

export function AuthForm({
  mode,
  action,
}: {
  mode: "signin" | "signup";
  action: AuthAction;
}) {
  const [state, formAction, pending] = useActionState(action, { error: null });
  const isSignUp = mode === "signup";

  return (
    <form action={formAction}>
      <Stack gap="medium" align="stretch">
        <ControlAndLabel label="Email">
          <Input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
          />
        </ControlAndLabel>
        <ControlAndLabel label="Password">
          <Input
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete={isSignUp ? "new-password" : "current-password"}
          />
        </ControlAndLabel>
        {state.error && <Text>{state.error}</Text>}
        {state.message && <Text>{state.message}</Text>}
        <Button type="submit" pending={pending}>
          {isSignUp ? "Create account" : "Sign in"}
        </Button>
      </Stack>
    </form>
  );
}
