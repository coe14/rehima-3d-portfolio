import circles from "@/public/circles.png";
import Image from "next/image";

const Circles = () => {
  return (
    <div className="pointer-events-none w-50 xl:w-75 absolute -right-16 -bottom-2 mix-blend-color-dodge animate-pulse duration-75 z-10">
      <Image
        src={circles}
        alt=""
        className="w-full h-auto"
      />
    </div>
  );
};

export default Circles;
