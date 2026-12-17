import { images } from "@/assets/images";
import Image from "next/image";
import Link from "next/link";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Lovebirds home">
      <Image src={images.logoMark} alt="" width={lg ? 48 : 34} height={lg ? 48 : 34} className={lg ? "" : "size-[30px] sm:size-[34px]"} priority={!lg} />
      <span className={`foil font-royal font-semibold ${lg ? "text-2xl tracking-[0.16em]" : "text-[15px] tracking-[0.12em] sm:text-xl sm:tracking-[0.16em]"}`}>
        LOVEBIRDS
      </span>
    </Link>
  );
}
