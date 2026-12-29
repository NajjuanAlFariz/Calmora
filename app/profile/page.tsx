import React from "react";
import { Navbar } from "@/components/Navbar";
import { ProfileClient } from "@/components/ProfileClient";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="profile" />
      <ProfileClient />
    </div>
  );
}
