import Image from "next/image";
import AuthForm from "./components/AuthForm";

export default function Home() {
  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-md">
      <Image alt="Logo" height="48" width="48" className="mx-auto w-auto" src="/logo.png" />
      <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-black">
        Sign in to your account
      </h2>
      <AuthForm/>
    </div>
  );
}