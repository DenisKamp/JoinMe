import { useState, useEffect } from "react";

import API from "./API.js";

const useLoad = (endpoint) => {
  // State ---------------------------------------
  const [records, setRecords] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState("Loading records ...");

  // Methods -------------------------------------
  const loadRecords = async (endpoint) => {
    const response = await API.get(endpoint);
    console.log("API response for", endpoint, ":", response);
    response.isSuccess ? setRecords(response.result) : setLoadingMessage(response.message);
  };

  useEffect(() => {
    loadRecords(endpoint);
  }, [endpoint]);

  // Return --------------------------------------

  return [records, setRecords, loadingMessage, loadRecords];
};

export default useLoad;