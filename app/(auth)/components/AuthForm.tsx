import Button from "@/components/Button";
import google from "@/public/google.webp";
import github from "@/public/github.png";

function AuthForm() {
  return (
    <div className="flex space-x-3">
      <Button icon={google} children="Login with Google" type="outline" />
      <Button icon={github} children="Login with Github" type="outline" />
    </div>
  );
}

export default AuthForm;
