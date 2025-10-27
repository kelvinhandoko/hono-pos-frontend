import LoginForm from "@/components/feature/auth/login/loginForm";
import Image from "next/image";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen">
      <LoginForm />

      <div className="relative hidden overflow-hidden lg:block lg:w-1/2">
        <Image
          src="/bg.svg"
          alt="Decorative Background"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
