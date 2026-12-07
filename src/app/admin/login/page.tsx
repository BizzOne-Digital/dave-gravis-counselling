import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { HeartsMark } from "@/components/shared/BrandMark";
import { getAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await getAdmin().catch(() => null)) redirect("/admin");
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-cream via-sage-light to-beige p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lift sm:p-10">
        <HeartsMark className="h-10 w-12 text-forest" />
        <h1 className="mt-5 font-serif text-3xl font-semibold">Admin sign in</h1>
        <p className="mb-8 mt-2 text-sm text-ink/70">Dave Gravis Counselling &amp; Two of Us Coaching</p>
        <LoginForm />
      </div>
    </main>
  );
}
