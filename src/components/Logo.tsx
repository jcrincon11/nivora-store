import Image from "next/image";

/**
 * The 931 mark (triangle "Cima & Ruta" over the numerals), from the brand kit's
 * Logo931.png with its black field made transparent. `size` is the height.
 */
export default function Logo({ size = 48, priority = false, className = "" }: { size?: number; priority?: boolean; className?: string }) {
  return (
    <Image
      src="/brand/931-mark.png"
      alt="931 Athletic Studio"
      width={Math.round((size * 314) / 427)}
      height={size}
      priority={priority}
      className={`logo ${className}`}
    />
  );
}
