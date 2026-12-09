"use client";
import { useEffect, useState } from "react";
import { today } from "@/lib/i18n";

// Rendered in the browser so the date is always today's, even though the
// page itself is built ahead of time.
export default function TodayDate({ lang }) {
  const [text, setText] = useState("");
  useEffect(() => setText(today(lang)), [lang]);
  return <span>{text}</span>;
}
