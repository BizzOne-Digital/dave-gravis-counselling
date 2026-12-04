import { AdminHeader } from "@/components/admin/AdminShell";
import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="FAQs" text="Add, edit, reorder and hide frequently asked questions." />
      <CollectionManager name="faqs" />
    </>
  );
}
