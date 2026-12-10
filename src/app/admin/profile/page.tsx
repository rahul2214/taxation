"use client";

import React, { useEffect, useState } from "react";
import { PageHeading } from "@/components/portal/PageHeading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { changeAdminPassword, getAdminSession, updateAdminName } from "@/lib/admin/api";

const MIN_LENGTH = 10;

/** Admin profile: the signed-in admin changes their own name and password. */
export default function AdminProfilePage() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [nameError, setNameError] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAdminSession().then((admin) => {
      if (admin?.name) {
        setName(admin.name);
        setSavedName(admin.name);
      }
    });
  }, []);

  const handleNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNameError("");
    const clean = name.replace(/\s+/g, " ").trim();
    if (!clean) {
      setNameError("Enter your name.");
      return;
    }
    if (clean.length > 100) {
      setNameError("The name can be at most 100 characters.");
      return;
    }
    setSavingName(true);
    try {
      const admin = await updateAdminName(clean);
      setName(admin.name);
      setSavedName(admin.name);
      toast({ title: "Name updated", description: `You're now shown as ${admin.name}.` });
    } catch (err: any) {
      setNameError(err?.message || "Could not save your name.");
      toast({ variant: "destructive", title: "Name not saved", description: err?.message || "Please try again." });
    } finally {
      setSavingName(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < MIN_LENGTH) {
      setError(`The new password must be at least ${MIN_LENGTH} characters.`);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("The new passwords don't match.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("The new password must be different from the current one.");
      return;
    }
    setSaving(true);
    try {
      await changeAdminPassword(currentPassword, newPassword);
      toast({ title: "Password changed", description: "Use your new password the next time you sign in." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setError(err?.message || "Could not change the password.");
      toast({ variant: "destructive", title: "Password not changed", description: err?.message || "Please try again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeading title="Profile" />
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Your name</CardTitle>
          <CardDescription>The name shown for you in the admin console.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleNameSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-name">Name</Label>
              <Input
                id="admin-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
              />
            </div>
            {nameError && (
              <p role="alert" className="text-sm text-destructive">
                {nameError}
              </p>
            )}
            <Button type="submit" disabled={savingName || name.trim() === savedName}>
              {savingName ? "Saving…" : "Save name"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>Change the password you use to sign in to the admin console.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-current-password">Current password</Label>
              <Input
                id="admin-current-password"
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-new-password">New password</Label>
              <Input
                id="admin-new-password"
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={MIN_LENGTH}
                required
              />
              <p className="text-xs text-muted-foreground">At least {MIN_LENGTH} characters.</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-confirm-password">Confirm new password</Label>
              <Input
                id="admin-confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save new password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
