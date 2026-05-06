

'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useStreamVideoClient } from "@stream-io/video-react-sdk";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import MenuItemCard from "./MenuitemCard";
import DatePicker from "react-datepicker";
import Loading from "./Loading";


const initialValues = {
  dateTime: new Date(),
  description: '',
  link: '',
};

const MainMenu = () => {
  const router = useRouter();
  const { user } = useUser();
  const client = useStreamVideoClient();

  const [values, setValues] = useState(initialValues);

  if (!user || !client) return <Loading />;

  // 🔥 Clean createMeeting function
  const createMeeting = async (type: 'Instant' | 'Schedule') => {
    try {
      if (!values.dateTime) {
        toast("Please select date and time");
        return;
      }

      const id = crypto.randomUUID();
      const call = client.call("default", id);

      if (!call) {
        toast("Failed to create call");
        return;
      }

      const startsAt = values.dateTime.toISOString();
      const description = values.description || "No Description";

      await call.getOrCreate({
        data: {
          starts_at: startsAt,
          custom: { description },
        },
      });

      await call.updateCallMembers({
        update_members: [{ user_id: user.id }],
      });

      // 🎯 Navigation
      if (type === "Instant") {
        router.push(`/meeting/${call.id}`);
        toast("Meeting Created Successfully");
      }

      if (type === "Schedule") {
        router.push("/upcoming");
        toast(`Meeting Scheduled at ${values.dateTime}`);
      }

    } catch (error: any) {
      toast(`Error: ${error.message}`);
    }
  };

  return (
    <section className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">

      {/* 🔥 NEW MEETING */}            
      <Dialog>
        <DialogTrigger>
          <MenuItemCard
            img="/assets/mettingfriend.svg"
            title="New Meeting"
            bgColor="bg-orange-500"
            hoverColor="hover:bg-orange-800"
          />
        </DialogTrigger>

        <DialogContent className="bg-gray-200 px-16 py-10 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black text-center">
              Start Instant Meeting 🤝
            </DialogTitle>

            <DialogDescription className="flex flex-col items-center gap-4">

              <Textarea
                placeholder="Add description"
                onChange={(e) =>
                  setValues({ ...values, description: e.target.value })
                }
              />

              <Button
                className="bg-blue-700 hover:bg-blue-900"
                onClick={() => createMeeting("Instant")}
              >
                Create Meeting
              </Button>

            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>


      {/* /* 🔥 JOIN MEETING */}
      <Dialog>
        <DialogTrigger>
          <MenuItemCard
            img="/assets/join.svg"
            title="Join Meeting"
            bgColor="bg-blue-600"
            hoverColor="hover:bg-blue-800"
          />
        </DialogTrigger>

        <DialogContent className="bg-gray-200 px-16 py-10 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-3xl text-center">
              Enter Meeting Link
            </DialogTitle>

            <DialogDescription className="flex flex-col gap-4 items-center">

              <Input
                placeholder="Paste meeting link"
                onChange={(e) =>
                  setValues({ ...values, link: e.target.value })
                }
              />

              <Button
                className="bg-blue-700 hover:bg-blue-900"
                onClick={() => router.push(values.link)}
              >
                Join Meeting
              </Button>

            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>


      {/* 🔥 SCHEDULE MEETING */ }      
      <Dialog>
        <DialogTrigger>
          <MenuItemCard
            img="/assets/calendar-symbol.svg"
            title="Schedule"
            bgColor="bg-blue-600"
            hoverColor="hover:bg-blue-800"
          />
        </DialogTrigger>

        <DialogContent className="bg-gray-200 px-16 py-10 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-3xl text-center">
              Schedule Meeting
            </DialogTitle>

            <DialogDescription className="flex flex-col gap-4">

              <Textarea
                placeholder="Add description"
                onChange={(e) =>
                  setValues({ ...values, description: e.target.value })
                }
              />

              <DatePicker
                selected={values.dateTime}
             onChange={(date: Date | null) =>
                  setValues({ ...values, dateTime: date! })
                }
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                className="inputs"
              />

              <Button
                className="bg-blue-700 hover:bg-blue-900"
                onClick={() => createMeeting("Schedule")}
              >
                Schedule
              </Button>

            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>


      {/* /* 🔥 RECORDINGS */}
      <MenuItemCard
        img="/assets/recordings.svg"
        title="Recordings"
        bgColor="bg-blue-600"
        hoverColor="hover:bg-blue-800"
        handleClick={() => router.push("/recordings")}
      />

    </section>
  );
};

export default MainMenu;









