import Image, { StaticImageData } from "next/image";
import { ReactNode } from "react";

function Button({
  icon,
  children,
  variant = "normal",
  ...props
}: {
  icon?: string | StaticImageData;
  children?: ReactNode;
  variant?: "normal" | "outline";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`space-x-3 items-center rounded-lg px-4 py-2 w-full ${variant === "outline" ? "border-2 border-main" : "bg-main"} ${icon ? "flex" : ""}`}
    >
      {icon && <Image src={icon} alt="icon" width={30} height={30} />}
      <span className="ml-2">{children}</span>
    </button>
  );
}

export default Button;
