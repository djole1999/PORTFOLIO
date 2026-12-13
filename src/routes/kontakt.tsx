import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageHeading } from "@/components/site-shell";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/site-data-contact";

export const Route = createFileRoute("/kontakt")({
  component: Kontakt,
  head: () => ({ meta: [
    { title: "Kontakt | Đorđe Milenković" },
    { name: "description", content: "Imate ideju? Pišite ili pozovite Đorđa Milenkovića za izradu sajta ili web aplikacije." },
    { property: "og:title", content: "Kontakt | Đorđe Milenković" },
    { property: "og:description", content: "Imate ideju? Pišite ili pozovite Đorđa Milenkovića za izradu sajta ili web aplikacije." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});

function Kontakt() {
  return (
    <div className="wrap py-12 sm:py-20">
      <PageHeading kicker="Kontakt" title={<>Imate ideju? <span className="text-gradient">Hajde da je ostvarimo.</span></>} intro="Javite mi šta imate na umu. Razgovarajmo o vašem sledećem digitalnom projektu." />
      <div className="mb-3">
        <p className="kicker">Moj kontakt</p>
        <p className="text-sm text-muted-foreground">Pišite ili pozovite me direktno.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <a href={`mailto:${CONTACT_EMAIL}`} className="glass-card flex items-center gap-3 p-4"><Mail size={18} className="text-brand-blue shrink-0" /><span className="flex flex-col"><span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Email</span><span>{CONTACT_EMAIL}</span></span><ArrowUpRight size={15} className="ml-auto" /></a>
        <a href={CONTACT_PHONE_HREF} className="glass-card flex items-center gap-3 p-4"><Phone size={18} className="text-brand-blue shrink-0" /><span className="flex flex-col"><span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Telefon</span><span>{CONTACT_PHONE}</span></span><ArrowUpRight size={15} className="ml-auto" /></a>
      </div>
    </div>
  );
}
