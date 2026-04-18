import Image from "next/image";
import logo from "@/public/logo.jpg";
import Input from "@/components/Input";
import google from "@/public/google.webp";
import github from "@/public/github.png";
function page() {
  return (
    <div className="flex">
      <div className="w-2/4 p-10 bg-primary h-screen flex items-center justify-center">
        <div className="space-y-10">
          <div className="flex items-center space-x-4">
            <Image src={logo} alt="logo" width={100} height={100} />
            <h1 className="text-5xl font-semibold">
              Creative <span className="text-main">Coder</span> Form
            </h1>
          </div>
          <p className="text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa nulla
            atque praesentium quam dicta amet commodi, iure, accusamus soluta
            fugiat eum perspiciatis eaque pariatur maxime blanditiis, porro
            labore. Pariatur, iste!
          </p>
          <button className="px-4 py-2 rounded-lg border-2 border-main w-full">
            Create a new account
          </button>
        </div>
      </div>
      <div className="w-2/4 h-screen flex justify-center items-center">
        <div className=" w-4/5 space-y-6">
          <h3 className="text-xl font-semibold">
            Sign in to Creative <span className="text-main">Coder</span> Forum
          </h3>
          <div className="space-y-3">
            <Input label="Email Address" />
          </div>
          <div className="space-y-3">
            <Input label="Password" />
          </div>
          <div>
            <button className="bg-main py-2 px-4 w-full rounded-lg">
              Login
            </button>
          </div>
          <div className="flex space-x-3">
            <button className="flex space-x-3 items-center border-2 border-main rounded-lg px-4 py-2 w-full">
              <Image src={google} alt="google icon" width={30} height={30} />
              <span className="ml-2">Login with Google</span>
            </button>
            <button className="flex space-x-3 items-center border-2 border-main rounded-lg px-4 py-2 w-full">
              <Image src={github} alt="github icon" width={30} height={30} />
              <span className="ml-2">Login with Github</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
