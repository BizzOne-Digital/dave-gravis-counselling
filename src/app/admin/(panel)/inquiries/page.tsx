import { AdminHeader } from "@/components/admin/AdminShell";
import { InquiryManager } from "@/components/admin/InquiryManager";

export default function Page() {
  return (
    <>
      <AdminHeader title="Inquiries" text="Consultation requests and contact messages. Private — never exposed publicly." />
      <InquiryManager />
    </>
  );
}
