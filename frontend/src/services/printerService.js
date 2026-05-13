

import axios from "../api/axios";

export const getPrinters = async (token) => {
  const response = await axios.get("http://localhost:8005/printers/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

