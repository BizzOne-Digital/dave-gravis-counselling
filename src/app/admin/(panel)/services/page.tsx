import { AdminHeader } from "@/components/admin/AdminShell";
import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="Services" text="Add, edit, reorder, hide or remove services." />
      <CollectionManager name="services" />
    </>
  );
}
