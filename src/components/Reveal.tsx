"use client";
import { m } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const Tag = (as === "li" ? m.li : m.div) as typeof m.div;
  return (
    <Tag className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} transition={{ delay }}>
      {children}
    </Tag>
  );
}
