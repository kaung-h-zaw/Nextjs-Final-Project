"use client";
import Button from "@/components/Button";
import google from "@/public/google.webp";
import github from "@/public/github.png";
import { Bounce, toast } from "react-toastify";
import { signIn } from "next-auth/react";
import ROUTES from "@/routes";

function AuthForm() {
  let oauthSignIn = async (type: "google" | "github") => {
    try {
      await signIn(type, {
        redirectTo: ROUTES.HOME,
      });
    } catch (e) {
      if (e instanceof Error) {
        toast.error(e.message, {
          position: "bottom-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      }
    }
  };
  return (
    <div className="flex space-x-3">
      <Button
        icon={google}
        children="Login with Google"
        variant="outline"
        onClick={() => oauthSignIn("google")}
      />
      <Button
        icon={github}
        children="Login with Github"
        variant="outline"
        onClick={() => oauthSignIn("github")}
      />
    </div>
  );
}

export default AuthForm;
