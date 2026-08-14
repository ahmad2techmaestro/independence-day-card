import { FiShare2, FiLink, FiCheck } from "react-icons/fi";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { useMagnetic } from "../../hooks/useMagnetic";
import { getCardUrl } from "../../config";
import { profile } from "../../data/profile";
import "./ActionBar.css";

export default function ActionBar({ onFeedback }) {
  // Two independent clipboard instances: the Copy Link button's own
  // "Copied" label must only react to that button being pressed, not
  // to the Share button's internal clipboard fallback.
  const copyLinkClipboard = useCopyToClipboard();
  const shareClipboard = useCopyToClipboard();
  const shareMagnet = useMagnetic({ strength: 8 });
  const copyMagnet = useMagnetic({ strength: 8 });

  const handleShare = async () => {
    const shareData = {
      title: profile.name,
      text: `${profile.name} — ${profile.role} (${profile.stack})`,
      url: getCardUrl(),
    };

    if (navigator?.share) {
      try {
        await navigator.share(shareData);
        onFeedback?.("Shared successfully", "success");
      } catch (err) {
        if (err?.name === "AbortError") return; // user closed the share sheet
        const ok = await shareClipboard.copy(shareData.url);
        onFeedback?.(
          ok ? "Couldn't open share sheet — link copied instead" : "Sharing isn't available right now",
          ok ? "success" : "error"
        );
      }
      return;
    }

    const ok = await shareClipboard.copy(shareData.url);
    onFeedback?.(ok ? "Link copied — paste it to share" : "Couldn't copy the link", ok ? "success" : "error");
  };

  const handleCopyLink = async () => {
    const ok = await copyLinkClipboard.copy(getCardUrl());
    onFeedback?.(ok ? "Link copied to clipboard" : "Couldn't copy the link", ok ? "success" : "error");
  };

  return (
    <div className="action-bar">
      <div className="action-bar__inner">
        <div ref={copyMagnet} className="action-magnet">
          <button
            type="button"
            className="action-btn action-btn--ghost"
            onClick={handleCopyLink}
            aria-label="Copy card link to clipboard"
          >
            {copyLinkClipboard.copied ? <FiCheck /> : <FiLink />}
            <span>{copyLinkClipboard.copied ? "Copied" : "Copy Link"}</span>
          </button>
        </div>

        <div ref={shareMagnet} className="action-magnet">
          <button
            type="button"
            className="action-btn action-btn--primary"
            onClick={handleShare}
            aria-label="Share this card"
          >
            <FiShare2 />
            <span>Share Card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
