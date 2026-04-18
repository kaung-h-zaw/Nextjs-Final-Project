import Image from "next/image";
import logo from "@/public/logo.jpg";
import Input from "@/components/Input";
import AuthForm from "../components/AuthForm";
import Button from "@/components/Button";
import Link from "next/link";
import ROUTES from "@/routes";
function page() {
  return (
    <div className="flex">
      <div className="w-2/4 p-10 bg-primary h-screen flex items-center justify-center">
        <div className="space-y-10">
          <Link href={ROUTES.HOME} className="flex items-center space-x-4">
            <Image src={logo} alt="logo" width={100} height={100} />
            <h1 className="text-5xl font-semibold">
              Creative <span className="text-main">Coder</span> Form
            </h1>
          </Link>
          <p className="text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa nulla
            atque praesentium quam dicta amet commodi, iure, accusamus soluta
            fugiat eum perspiciatis eaque pariatur maxime blanditiis, porro
            labore. Pariatur, iste!
          </p>
          <Button children="Login account" variant="outline" />
        </div>
      </div>
      <div className="w-2/4 h-screen flex justify-center items-center">
        <div className=" w-4/5 space-y-6">
          <h3 className="text-xl font-semibold">
            Sign in to Creative <span className="text-main">Coder</span> Forum
          </h3>
          <div>
            <Input label="Name" />
          </div>
          <div>
            <Input label="Username" />
          </div>
          <div>
            <Input label="Email Address" />
          </div>
          <div>
            <Input label="Password" />
          </div>
          <div>
            <Button children="Register" />
          </div>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}

export default page;
