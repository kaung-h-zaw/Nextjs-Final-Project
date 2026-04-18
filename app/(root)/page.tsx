import { auth } from "@/auth";

async function page() {
  let session = await auth();
  console.log(session);
  return <>{session?.user?.name}</>;
}

export default page;
