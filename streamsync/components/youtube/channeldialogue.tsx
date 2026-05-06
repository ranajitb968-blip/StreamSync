"use client";

import { useRouter } from "next/navigation";
import React, { FormEvent, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { useUser } from "@/lib/AuthContext";
import { CardDescription } from "../ui/card";
import axiosInstance from "@/lib/axiosinstance";

const Channeldialogue = ({ isopen, onclose, channeldata, mode }: any) => {
const { user ,login } =useUser();
  // const user: any = {
  //   id: "1",
  //   name: "John Doe",
  //   avatar: "https://i.pravatar.cc/150?img=3",
  //   email: "john.doe@example.com",
  //   image: "https://i.pravatar.cc/150?img=3",
  // };

  const router = useRouter();

  const [formdata, setFormData] = useState({
    name: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (channeldata && mode === "edit") {
      setFormData({
        name: channeldata.name || "",
        description: channeldata.description || "",
      });
    } else {
      setFormData({
        name: user?.name || "",
        description: "",
      });
    }
  }, [channeldata]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
      const payload = {
        channelname: formdata.name,
        description: formdata.description,
           
          };
    
          const response = await axiosInstance.patch(
            `/user/update/${user._id}`,
            payload
          );
          login(response?.data);
          router.push(`/channel/${user?._id}`);
          setFormData({
            name: "",
            description:"",
          });
          onclose();
  };

  

  return (
    <Dialog open={isopen} onOpenChange={onclose}>
      <DialogContent className="bg-black text-white border border-gray-700 max-w-lg">

        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {mode === "create"
              ? "Create your channel"
              : "Edit your channel"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Channel Name */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Channel Name
            </label>

            <input
              type="text"
              name="name"
              value={formdata.name}
              onChange={handleChange}
              className="w-full bg-black border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-white"
            />
          </div>

          {/* Channel Description */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Channel Description
            </label>

            <textarea
              name="description"
              rows={4}
              value={formdata.description}
              onChange={handleChange}
              placeholder="Tell viewers about your channel..."
              className="w-full bg-black border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-white"
            />
          </div>

       <DialogFooter className="flex justify-between items-center mt-4">

          <Button
  type="button"
  onClick={onclose}
  className="bg-transparent border border-gray-500 text-white hover:bg-gray-800"
>
  Cancel
</Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-white text-black hover:bg-gray-200"
            >
              {isSubmitting
                ? "Saving..."
                : mode === "create"
                ? "Create Channel"
                : "Save Changes"}
            </Button>

          </DialogFooter>

        </form>

      </DialogContent>
    </Dialog>
  );
};

export default Channeldialogue;

function login(result: any) {
  throw new Error("Function not implemented.");
}
