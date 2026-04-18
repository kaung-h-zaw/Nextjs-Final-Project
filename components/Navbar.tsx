import Image from "next/image";
import logo from "../public/logo.jpg";
import profile from "../public/profile.jpg";
import Input from "./Input";

function Navbar() {
  return (
    <nav className="flex justify-between px-10 py-6">
      <div className="flex items-center justify-center space-x-4">
        <Image
          src={logo}
          width={60}
          height={60}
          priority
          alt="logo"
          className="rounded-full aspect-square object-cover"
        />
        <h1 className="font-bold">
          Creative <span className="text-main">Coder</span>
        </h1>
      </div>
      <div className="w-[600px]">
        <Input placeholder={"search anything globally"} />
      </div>
      <div>
        <Image
          src={profile}
          width={45}
          height={45}
          alt="profile"
          className="rounded-full aspect-square object-cover"
        />
      </div>
    </nav>
  );
}

export default Navbar;
