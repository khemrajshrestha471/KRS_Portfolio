import { useEffect } from "react";

/*
 * Phones: the floating chat button (Tawk.to, loaded by public/tawk.js) would
 * cover text while reading, so it only appears once `endRef` — the end of the
 * page, where space is reserved for it — is on screen. Wider screens have room
 * and always show it.
 */
export function useChatBubble(endRef) {
  useEffect(() => {
    const api = (window.Tawk_API = window.Tawk_API || {});
    const phone = window.matchMedia("(max-width: 900px)");
    let atEnd = false;

    const apply = () => {
      if (api.isChatMaximized?.()) return; // never close a chat in progress
      if (!phone.matches || atEnd) api.showWidget?.();
      else api.hideWidget?.();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        atEnd = entry.isIntersecting;
        apply();
      },
      { threshold: 0.6 }
    );
    if (endRef.current) io.observe(endRef.current);
    phone.addEventListener("change", apply);
    api.onLoad = apply; // the widget usually arrives after the page
    api.onChatMinimized = apply;
    apply();

    return () => {
      io.disconnect();
      phone.removeEventListener("change", apply);
    };
  }, [endRef]);
}
