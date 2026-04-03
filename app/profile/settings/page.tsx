"use client";

import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { profileUser } from "@/lib/data/mock-user";

type SettingsValues = {
  fullName: string;
  email: string;
  phone: string;
};

export default function ProfileSettingsPage() {
  const { register, handleSubmit } = useForm<SettingsValues>({
    defaultValues: {
      fullName: profileUser.fullName,
      email: profileUser.email,
      phone: profileUser.phone
    }
  });

  return (
    <Card>
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="text-sm font-semibold text-white">Profile settings</div>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(() => undefined)}>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...register("fullName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" {...register("phone")} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg">
              Save settings
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
