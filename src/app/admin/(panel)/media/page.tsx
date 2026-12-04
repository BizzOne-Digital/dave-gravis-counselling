import { AdminHeader } from "@/components/admin/AdminShell";
import { MediaManager } from "@/components/admin/MediaManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="Media Library" text="Images stored in MongoDB. Images in use cannot be deleted." />
      <MediaManager />
    </>
  );
}
