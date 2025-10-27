"use client";
import { PasswordInput } from "@/components/base/input/passwordInput";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/better-auth/client";
import { loginPayloadSchema } from "@/schema/auth/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    resolver: zodResolver(loginPayloadSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const router = useRouter();

  const onSubmit: SubmitHandler<z.infer<typeof loginPayloadSchema>> = async (
    data,
  ) => {
    setIsLoading(true);
    const result = await authClient.signIn.email({
      email: data.email,
      password: data.password,
      callbackURL: "/",
    });

    if (result?.error) {
      toast.error(`Login failed: ${result.error.message}`);
    }

    if (result?.data) {
      router.replace(result.data?.url ?? "/");
      toast.success("Logged in successfully!");
    }

    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md space-y-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary flex size-10 items-center justify-center rounded-lg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-6 text-white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back !
            </h1>
            <p className="text-muted-foreground">
              Enter to get access to data & information.
            </p>
          </div>

          <form
            autoComplete="off"
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="gap-0">
                    email<span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="gap-0">
                    Password<span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <PasswordInput {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-between">
              <Link
                href="/auth/forgot-password"
                className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
              >
                Forgot your password ?
              </Link>
            </div>

            <Button
              type="submit"
              className="h-11 w-full text-base"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="border-border w-full border-t" />
              </div>
            </div>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                Don&apos;t have an account ?{" "}
              </span>
              <Link
                href="/auth/register"
                className="text-primary hover:text-primary/80 font-medium underline transition-colors"
              >
                Register here
              </Link>
            </div>
          </form>
        </div>
      </div>
    </Form>
  );
};

export default LoginForm;
