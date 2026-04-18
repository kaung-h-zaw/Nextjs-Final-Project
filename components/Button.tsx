import Image, { StaticImageData } from "next/image";
import { ReactNode } from "react";

function Button({
  icon,
  children,
  type = "normal",
}: {
  icon?: string | StaticImageData;
  children?: ReactNode;
  type?: "normal" | "outline";
}) {
  return (
    <button
      className={`space-x-3 items-center rounded-lg px-4 py-2 w-full ${type === "outline" ? "border-2 border-main" : "bg-main"} ${icon ? "flex" : ""}`}
    >
      {icon && <Image src={icon} alt="icon" width={30} height={30} />}
      <span className="ml-2">{children}</span>
    </button>
  );
}

export default Button;
