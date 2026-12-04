import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { JsonLd } from "@/components/shared/JsonLd";
import { getServices, getSettings } from "@/lib/data";
import { orgSchema } from "@/lib/seo";

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <JsonLd data={orgSchema(s, services)} />
      <Header name={s.businessName} subtitle={s.subtitle} tagline={s.tagline} phone={s.phone} mark={s.brandMark} />
      <main id="main">{children}</main>
      <Footer s={s} services={services} />
      <FloatingActions phone={s.phone} />
    </>
  );
}
