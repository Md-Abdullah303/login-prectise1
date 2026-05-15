"use client";
import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";

const DeleteButton = () => {
  const router = useRouter();
  const handleDlt = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh("/");
  };
  return (
    <Button onClick={handleDlt} variant="danger">
      Logout
    </Button>
  );
};

export default DeleteButton;
