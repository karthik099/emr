'use client';
import React from "react";
import dynamic from "next/dynamic";

const Loader = dynamic(() => import("@/components/common/Loader"), { ssr: false });

export default function Loading() {
  return <Loader message="Loading…" />;
}
