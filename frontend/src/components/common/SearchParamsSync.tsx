"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export function SearchParamsSync({
  onSync,
}: {
  onSync: (params: URLSearchParams) => void;
}) {
  const searchParams = useSearchParams();
  const lastSerializedRef = useRef<string>("");

  useEffect(() => {
    const serialized = searchParams.toString();
    if (serialized && serialized !== lastSerializedRef.current) {
      lastSerializedRef.current = serialized;
      onSync(searchParams);
    }
  }, [searchParams, onSync]);

  return null;
}

