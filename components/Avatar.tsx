import Image from "next/image";

const Avatar = () => {
  return (
    <div className="hidden xl:flex xl:max-w-none pointer-events-none select-none">
      <Image
        src="/avatar.svg"
        alt=""
        width={400}
        height={400}
        className="w-full h-auto"
        preload
      />
    </div>
  );
};

export default Avatar;
