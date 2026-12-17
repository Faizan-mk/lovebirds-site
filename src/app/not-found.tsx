import Link from "next/link";
import { Ornament } from "@/components/ui/Ornament";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-4 pt-28 text-center">
      <div>
        <Ornament className="mx-auto mb-6" />
        <h1 className="font-serif text-[clamp(44px,7vw,96px)] font-medium leading-none">This page went missing</h1>
        <p className="mx-auto mt-5 max-w-[40ch] text-lg text-mute">The link may be old. Everything about Lovebirds is on the home page.</p>
        <Link href="/" className="btn btn-gold foil-fill mt-9">
          Back to home
        </Link>
      </div>
    </section>
  );
}
