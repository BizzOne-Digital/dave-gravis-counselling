import { AdminHeader } from "@/components/admin/AdminShell";
import { ContentEditor } from "@/components/admin/ContentEditor";

export default function Page() {
  return (
    <>
      <AdminHeader title="Page Content" text="Edit text and images for each public page. Changes publish immediately on save." />
      <ContentEditor />
    </>
  );
}
