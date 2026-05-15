import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import React from "react";
import { UpdateUserData } from "../components/form/UpdateUserData";

const ProfilePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const userData = session?.user;

  return (
    <div>
      <div className=" flex flex-col items-center gap-3.5 mt-20 py-15 border">
        <h1>Profile</h1>
        <div className="w-100 ">
          <Image
            src={userData?.image}
            alt="user logo"
            width={4000}
            height={2000}
            className="w-full object-center h-100 object-cover rounded-full"
          />
        </div>
        <h1>{userData?.name}</h1>
        <p>{userData?.email}</p>
      </div>

      <div className="mx-auto container py-10">
        <UpdateUserData userData={userData} />
      </div>
    </div>
  );
};

export default ProfilePage;
