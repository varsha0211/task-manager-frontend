const BASE_URL = import.meta.env.VITE_API_URL;

export const createTask = async (data) => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getTasks = async () => {
  const res = await fetch(`${BASE_URL}/tasks`);
  return res.json();
};

export const updateTaskStatus = async (id, status) => {
  const res = await fetch(`${BASE_URL}/tasks/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
};

export const getStats = async () => {
  const res = await fetch(`${BASE_URL}/tasks/stats`);
  return res.json();
};

export const getActivities = async () => {
  const res = await fetch(`${BASE_URL}/activities`);
  return res.json();
};
