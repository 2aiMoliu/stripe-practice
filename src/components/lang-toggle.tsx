import { setLang } from "@/app/actions";
import { Button } from "@/components/elanor-client";
import { LANGS, type Dict, type Lang } from "@/lib/i18n";

export function LangToggle({ lang, t }: { lang: Lang; t: Dict }) {
  return (
    <form action={setLang} aria-label={t.langToggleLabel}>
      <div style={{ display: "flex", gap: "var(--semantic-dimension-space-gap-xSmall, 4px)" }}>
        {LANGS.map((value) => (
          <Button
            key={value}
            type="submit"
            name="lang"
            value={value}
            hierarchy={value === lang ? "secondary" : "tertiary"}
            density="compact"
            aria-pressed={value === lang}
          >
            {value.toUpperCase()}
          </Button>
        ))}
      </div>
    </form>
  );
}
