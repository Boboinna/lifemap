"use client";
import { useEffect } from "react";
import { backend } from "@/lib/backend";

export default function AuthInit() {
  useEffect(() => { backend(); }, []);
  return null;
}