export type Meeting = {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    type: string;
    status: "Upcoming" | "Completed";
  };

  export const meetings: Meeting[] = [
    {
      id: 1,
      title: "Chapter team meeting",
      date: "2026-11-10",
      time: "16:00–17:00",
      location: "Lisbon campus",
      type: "Chapter",
      status: "Upcoming",
    },
    {
      id: 2,
      title: "Consulting case workshop",
      date: "2026-11-13",
      time: "14:00–16:00",
      location: "Room to be announced",
      type: "Learning",
      status: "Upcoming",
    },
    {
      id: 3,
      title: "Society introduction",
      date: "2026-10-20",
      time: "15:00–16:00",
      location: "Lisbon campus",
      type: "General",
      status: "Completed",
    },
  ];