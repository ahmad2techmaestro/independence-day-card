import { useCallback, useRef, useState } from "react";

/**
 * useCopyToClipboard
 * Copies text to the clipboard and exposes a transient `copied` flag,
 * useful for driving "Copied!" micro-feedback in the UI.
 */
export function useCopyToClipboard(resetDelay = 1800) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  const copy = useCallback(
    async (text) => {
      let success = false;
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          success = true;
        } else {
          // Fallback for older / non-secure contexts
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          success = document.execCommand("copy");
          document.body.removeChild(textarea);
        }
      } catch {
        success = false;
      }

      if (success) {
        setCopied(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), resetDelay);
      }
      return success;
    },
    [resetDelay]
  );

  return { copied, copy };
}
