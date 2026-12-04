import { AdminHeader } from "@/components/admin/AdminShell";
import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="Coaches" text="Update coach profiles, photos, biographies and certification links." />
      <CollectionManager name="coaches" />
    </>
  );
}
