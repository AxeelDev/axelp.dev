"use client";
import NextLink from "next/link";
import { useRef, type ComponentProps } from "react";

// Opens the page when the mouse button goes down instead of when it comes back up, which saves the 50 to 100 ms a press takes.
// Touch keeps the normal tap, so scrolling or long-pressing on a link never opens it. Keyboard and modified clicks are untouched.
export default function InstantLink({ prefetch = true, ...props }: Omit<ComponentProps<typeof NextLink>, "onPointerDown" | "onMouseDown" | "onClick">) {
  const mouse = useRef(false), opened = useRef(false);
  return <NextLink {...props} prefetch={prefetch}
    onPointerDown={(event) => { mouse.current = event.pointerType === "mouse"; }}
    onMouseDown={(event) => {
      opened.current = false;
      const link = event.currentTarget;
      if (!mouse.current || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (link.target && link.target !== "_self")) return;
      event.preventDefault(); // No link dragging or text selection while the page changes.
      link.click(); // Next's own click handling does the navigation.
      opened.current = true;
    }}
    onClick={(event) => {
      // The real click follows on release. The page is already open, so don't open it twice. Keyboard and scripted clicks have detail 0.
      if (opened.current && event.detail > 0) event.preventDefault();
      opened.current = false;
    }} />;
}
