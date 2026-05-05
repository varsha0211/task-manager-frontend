import { useEffect, useState } from "react";
import { getStats } from "../api/taskApi";

const Stats = () => {
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const load = async () => {
      fetchStats();
    };
    load();
  }, []);

  if (!stats) {
    return <p className="p-4">Loading stats...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      {/* Total Tasks */}
      <div className="border p-4 rounded">
        <h2 className="text-sm text-gray-500">Total Tasks</h2>
        <p className="text-2xl font-semibold">{stats.totalTasks}</p>
      </div>

      {/* Status Count */}
      <div className="border p-4 rounded">
        <h2 className="text-sm text-gray-500 mb-2">Tasks by Status</h2>

        {stats.statusCount.map((item) => (
          <div key={item._id} className="flex justify-between text-sm">
            <span>{item._id}</span>
            <span>{item.count}</span>
          </div>
        ))}
      </div>

      {/* Most Common Tag */}
      <div className="border p-4 rounded">
        <h2 className="text-sm text-gray-500">Most Common Tag</h2>

        {stats.mostCommonTag ? (
          <p className="text-lg font-medium">
            {stats.mostCommonTag._id} ({stats.mostCommonTag.count})
          </p>
        ) : (
          <p className="text-gray-500">No tags available</p>
        )}
      </div>
    </div>
  );
};

export default Stats;
