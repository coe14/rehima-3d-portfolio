import Image from "next/image";

export default function Avatar() {
  return (
    <Image
      src="/hero-ry.svg"
      alt=""
      width={640}
      height={720}
      className="w-full h-auto select-none"
      loading="eager"
    />
  );
}
