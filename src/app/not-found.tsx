import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-cream px-6 text-center">
      <div>
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="h-display mt-4">This path leads somewhere quiet.</h1>
        <p className="lead mt-4">The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="btn-primary mt-8">Return Home</Link>
      </div>
    </main>
  );
}
