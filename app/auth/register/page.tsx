"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RegisterValues = {
  fullName: string;
  email: string;
  password: string;
};

export default function RegisterPage() {
  const { register, handleSubmit } = useForm<RegisterValues>();

  return (
    <main className="safe-px safe-pb safe-pt flex min-h-screen items-center justify-center py-8">
      <div className="surface-strong w-full max-w-md p-6 sm:p-8">
        <div className="eyebrow">Create account</div>
        <h1 className="mt-4 text-3xl">Save your game identities.</h1>
        <p className="mt-2">
          Register to track top-ups, reuse player details, and unlock wallet-based checkout.
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(() => undefined)}>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...register("fullName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...register("password")} />
          </div>
          <Button type="submit" size="lg" className="w-full">
            Create account
          </Button>
        </form>
        <div className="mt-4 text-[12px] text-slate-400">
          Already registered?{" "}
          <Link href="/auth/login" className="font-semibold text-white">
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
