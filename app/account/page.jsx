import React from "react";
import { UserProfile } from "@clerk/nextjs";

const AccountPage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen py-10 bg-gray-50">
      <UserProfile routing="hash" />
    </div>
  );
};

export default AccountPage;