"use client";
import dynamic from "next/dynamic";

// The 3D code is loaded lazily, in the browser only.
export default dynamic(() => import("./RobotStage"), { ssr: false });
