"use client";

import { useEffect, useRef } from "react";

export function InstagramAppLink({ href, children, ...props }) {
  const cleanupRef = useRef(() => {});

  useEffect(() => () => cleanupRef.current(), []);

  function openInstagram(event) {
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    cleanupRef.current();

    const username = new URL(href).pathname.split("/").filter(Boolean)[0];
    let timer;
    function cleanup() {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", cleanup);
    }
    function handleVisibility() {
      if (document.hidden) cleanup();
    }
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", cleanup);
    timer = window.setTimeout(() => {
      cleanup();
      if (!document.hidden) window.location.assign(href);
    }, 2000);
    cleanupRef.current = cleanup;
    window.location.assign(`instagram://user?username=${encodeURIComponent(username)}`);
  }

  return <a {...props} href={href} onClick={openInstagram}>{children}</a>;
}
