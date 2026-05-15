"use client";

import { authClient } from "@/lib/auth-client";
import { Envelope } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";

export function UpdateUserData({ userData }) {
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const updatedUser = Object.fromEntries(formData.entries());

    // console.log(updatedUser);
    const res = await authClient.updateUser({
      name: updatedUser.name,
      image: updatedUser.image,
    });
    await authClient.changeEmail({
      newEmail: updatedUser.email,
      callbackURL: "/", // to redirect after verification
    });
    console.log(res);
    router.refresh("/profile");
  };

  return (
    <Modal>
      <Button className={"mx-auto"} variant="secondary">
        Open Contact Form
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>update your profile</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form className="flex  flex-col gap-4" onSubmit={onSubmit}>
                  {/* name */}
                  <TextField
                    defaultValue={userData?.name}
                    className="w-full "
                    name="name"
                    type="text"
                  >
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>

                  {/* email */}
                  <TextField
                    defaultValue={userData?.email}
                    isRequired
                    name="email"
                    type="email"
                    validate={(value) => {
                      if (
                        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                      ) {
                        return "Please enter a valid email address";
                      }
                      return null;
                    }}
                  >
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                    <FieldError />
                  </TextField>

                  {/* image uri */}
                  <TextField
                    className="w-full "
                    defaultValue={userData?.image}
                    name="image"
                    type="text"
                  >
                    <Label>Image URI</Label>
                    <Input placeholder="Enter your ImageURI" />
                  </TextField>

                  <div className="flex gap-2">
                    <Button slot={"close"} type="submit">
                      Save
                    </Button>
                  </div>
                </Form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
