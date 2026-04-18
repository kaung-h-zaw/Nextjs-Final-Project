import Button from "@/components/Button";
import google from "@/public/google.webp";
import github from "@/public/github.png";
import { signIn } from "@/auth";

function AuthForm() {
  return (
    <div className="flex space-x-3">
      <Button icon={google} children="Login with Google" type="outline" />
      <form
        className="w-full"
        action={async () => {
          "use server";
          await signIn("github");
        }}
      >
        <Button icon={github} children="Login with Github" type="outline" />
      </form>
    </div>
  );
}

export default AuthForm;
