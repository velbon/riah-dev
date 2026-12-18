import type { PictogramName } from "./pictogram";
import { Pictogram } from "./pictogram";
import { Button } from "./ui/button";
import { Heading } from "./ui/heading";
import { Section } from "./ui/section";
import { SectionHead } from "./ui/section-head";
import { Text } from "./ui/text";
import { wakapay } from "@/lib/site";

const ways: {
  pictogram: PictogramName;
  title: string;
  detail: string;
  isNew?: boolean;
  action?: { href: string; label: string };
}[] = [
  {
    pictogram: "money",
    title: "Online",
    detail: "Open the shop on any phone or computer and pay with Orange Money or Africell Money.",
    action: { href: wakapay.url, label: "Buy online" },
  },
  {
    pictogram: "apps",
    title: "In the Monime Dash app",
    detail: "Open RIAH WakaPay inside Dash and buy without leaving the app.",
    isNew: true,
  },
  {
    pictogram: "sms",
    title: `No data? Dial ${wakapay.ussd}`,
    detail:
      "Works on any phone, no internet needed. Choose your package and how many, then confirm with your PIN.",
    isNew: true,
    action: { href: wakapay.ussdTel, label: `Dial ${wakapay.ussd}` },
  },
];

/** RIAH WakaPay: the three ways to buy Waka TV vouchers. */
export function WakaPay({ tone = "surface" }: { tone?: "surface" | "alt" }) {
  return (
    <Section tone={tone} aria-labelledby="wakapay-title">
      <SectionHead
        id="wakapay-title"
        align="split"
        title="Waka TV vouchers, from any phone"
        lead="RIAH WakaPay sells Standard and Premium Waka TV vouchers. Buy one or several at once, and your codes arrive on screen, by SMS and by email."
        action={
          <Button href={wakapay.url} variant="solid">
            Go to RIAH WakaPay
          </Button>
        }
      />
      <ul className="mt-12 grid border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
        {ways.map((w, i) => (
          <li
            key={w.title}
            className={`flex flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0 ${i ? "border-t border-line md:border-t-0" : ""}`}
          >
            <div className="flex items-center gap-3">
              <Pictogram name={w.pictogram} className="size-12" />
              {w.isNew && (
                <span className="rounded-full bg-signal px-2.5 py-0.5 text-caption font-semibold uppercase tracking-wide text-fg">
                  New
                </span>
              )}
            </div>
            <Heading as="h3" size="h3" className="mt-5">
              {w.title}
            </Heading>
            <Text className="mt-3">{w.detail}</Text>
            {w.action && (
              <div className="mt-auto pt-5">
                <Button href={w.action.href} variant="link">
                  {w.action.label}
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
