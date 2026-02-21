"use client";
import { AppDispatch } from "@/redux/store";
import { setuserData } from "@/redux/userSlice";
import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const UseCurrentUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get("/api/me");
      // console.log("this is response",res);
      dispatch(setuserData(res.data));

    };

    fetchUser();
  }, []);

  return null;
};

export default UseCurrentUser;
