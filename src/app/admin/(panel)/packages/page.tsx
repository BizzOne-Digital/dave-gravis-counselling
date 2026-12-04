import { AdminHeader } from "@/components/admin/AdminShell";
import { CollectionManager } from "@/components/admin/CollectionManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="Coaching Packages" text="Manage pricing (CAD), sessions, durations and included features." />
      <CollectionManager name="packages" />
    </>
  );
}
