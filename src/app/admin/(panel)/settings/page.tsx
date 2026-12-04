import { AdminHeader } from "@/components/admin/AdminShell";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default function Page() {
  return (
    <>
      <AdminHeader title="Website Settings" text="Business details, contact info, branding, SEO and privacy text." />
      <SettingsForm />
    </>
  );
}
