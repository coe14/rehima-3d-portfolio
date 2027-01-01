import Image from "next/image";

const TopLeftImg = () => {
  return (
    <div className="absolute left-0 top-0 sepia z-10 w-50 xl:w-100 opacity-25 pointer-events-none select-none">
      <Image
        src="/top-left-img.png"
        alt=""
        width={411}
        height={405}
        className="w-full h-auto"
        preload
      />
    </div>
  );
};

export default TopLeftImg;
