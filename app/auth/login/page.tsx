"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LoginValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit } = useForm<LoginValues>();

  return (
    <main className="safe-px safe-pb safe-pt flex min-h-screen items-center justify-center py-8">
      <div className="surface-strong w-full max-w-md p-6 sm:p-8">
        <div className="eyebrow">Account</div>
        <h1 className="mt-4 text-3xl">Welcome back.</h1>
        <p className="mt-2">Sign in to track orders, use wallet balance, and save player IDs.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(() => undefined)}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...register("password")} />
          </div>
          <Button type="submit" size="lg" className="w-full">
            Sign in
          </Button>
        </form>
        <div className="mt-4 text-[12px] text-slate-400">
          New here?{" "}
          <Link href="/auth/register" className="font-semibold text-white">
            Create an account
          </Link>
        </div>
      </div>
    </main>
  );
}
