import { connection } from "next/server";
import {
  Card,
  Heading,
  InlineCode,
  Stack,
  Text,
} from "@/components/elanor-client";
import { getMissingEnvVars } from "@/lib/env";

export async function SetupNotice() {
  await connection();
  const missing = getMissingEnvVars();

  if (missing.length === 0) return null;

  return (
    <Card>
      <Stack gap="small">
        <Heading level={2}>Environment variables missing</Heading>
        <Text>
          Copy <InlineCode>.env.example</InlineCode> to{" "}
          <InlineCode>.env.local</InlineCode> and set:
        </Text>
        <Stack gap="xSmall">
          {missing.map((name) => (
            <InlineCode key={name} variant="plain">
              {name}
            </InlineCode>
          ))}
        </Stack>
      </Stack>
    </Card>
  );
}
