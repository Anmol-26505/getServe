import { useState, useEffect } from "react";
import { getProviders } from "../API/Randomapi";
import transformProviders from "../utilities/DataTransform";

const useProviders = () => {
  const [providers, setProviders] = useState([]);
  const fetchProviders = async () => {
    const users = await getProviders();
    console.log("Users from API:", users);


    const transformedUsers = transformProviders(users);

    console.log(transformedUsers);

    setProviders(transformedUsers);
  };
  useEffect(() => {
    fetchProviders();
  }, []);

  return providers;
};
export default useProviders;
