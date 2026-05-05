import { useEffect, useState } from "react";
import socket from "../socket";

const ActivityFeed = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    socket.on("activityCreated", (activity) => {
      setActivities((prev) => [activity, ...prev]);
    });

    return () => {
      socket.off("activityCreated");
    };
  }, []);

  return (
    <div className="border p-3 rounded">
      <h2 className="font-semibold mb-2">Activity</h2>

      {activities.map((act) => (
        <div key={act._id} className="text-sm border-b py-1">
          {act.message}
        </div>
      ))}
    </div>
  );
};

export default ActivityFeed;
