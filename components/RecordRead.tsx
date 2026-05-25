"use client";

import { useEffect } from "react";
import { getUserId } from "@/lib/user-id";

interface RecordReadProps {
  articleId: string;
  category: string;
}

export function RecordRead({ articleId, category }: RecordReadProps) {
  useEffect(() => {
    const userId = getUserId();
    fetch("/api/read", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-user-id": userId,
      },
      body: JSON.stringify({ articleId, category }),
    }).catch(() => {});
  }, [articleId, category]);

  return null;
}
