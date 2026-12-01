"use client";

import { useState, useRef, useEffect } from "react";
import { Share2, Link2, Check, MoreHorizontal, X } from "lucide-react";

export default function ShareButton({
  title = "After Motion Z",
  text = "Create amazing videos on your Android phone with After Motion Z.",
  url = "",
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const getShareUrl = () =>
    url || (typeof window !== "undefined" ? window.location.href : "");

  const openPopup = (shareLink) => {
    window.open(shareLink, "_blank", "noopener,noreferrer,width=600,height=500");
    setOpen(false);
  };

  const handleCopy = async () => {
    const shareUrl = getShareUrl();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } else {
      setOpen(false);
    }
  };

  const handleMoreShare = async () => {
    const shareUrl = getShareUrl();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
      } catch (err) {
        if (err.name !== "AbortError") await handleCopy();
      }
    } else {
      await handleCopy();
    }
    setOpen(false);
  };

  const shareItems = [
    {
      id: "whatsapp",
      name: "WhatsApp",
      hoverStyle: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
      onClick: () =>
        openPopup(
          `https://api.whatsapp.com/send?text=${encodeURIComponent(
            `${title} - ${getShareUrl()}`
          )}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      ),
    },
    {
      id: "facebook",
      name: "Facebook",
      hoverStyle: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
      onClick: () =>
        openPopup(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            getShareUrl()
          )}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.38v3.2h2.77V22h3.35Z" />
        </svg>
      ),
    },
    {
      id: "x",
      name: "X",
      hoverStyle: "hover:bg-[#111827] hover:text-white hover:border-[#111827]",
      onClick: () =>
        openPopup(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            title
          )}&url=${encodeURIComponent(getShareUrl())}`
        ),
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      id: "telegram",
      name: "Telegram",
      hoverStyle: "hover:bg-[#26A5E4] hover:text-white hover:border-[#26A5E4]",
      onClick: () =>
        openPopup(
          `https://t.me/share/url?url=${encodeURIComponent(
            getShareUrl()
          )}&text=${encodeURIComponent(title)}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22.05 2.36a1.15 1.15 0 0 0-1.2-.19L2.24 9.75a1.15 1.15 0 0 0 .06 2.17l4.64 1.56 1.79 5.65a1.15 1.15 0 0 0 1.98.42l2.68-2.97 4.79 3.53a1.15 1.15 0 0 0 1.8-.68l2.8-15.4a1.15 1.15 0 0 0-.72-1.41ZM9.42 13.79l8.78-7.79-6.98 9.24-.27 3.03-1.53-4.48Z" />
        </svg>
      ),
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      hoverStyle: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
      onClick: () =>
        openPopup(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            getShareUrl()
          )}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 12.82c0-2.76-1.47-4.05-3.44-4.05-1.58 0-2.29.87-2.69 1.48V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.88-1.35 1.9-1.35 1.34 0 1.87 1.02 1.87 2.52V19.5h3.38v-6.68Z" />
        </svg>
      ),
    },
    {
      id: "reddit",
      name: "Reddit",
      hoverStyle: "hover:bg-[#FF4500] hover:text-white hover:border-[#FF4500]",
      onClick: () =>
        openPopup(
          `https://www.reddit.com/submit?url=${encodeURIComponent(
            getShareUrl()
          )}&title=${encodeURIComponent(title)}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.07c0-1.3-.95-2.36-2.2-2.53-.38-.05-.75.04-1.08.23a11.35 11.35 0 0 0-5.43-1.69l1.04-4.88 3.38.72a1.76 1.76 0 0 0 1.73 1.45 1.76 1.76 0 1 0-1.57-2.54l-3.79-.8a.46.46 0 0 0-.55.36l-1.16 5.45a11.42 11.42 0 0 0-5.65 1.68 2.55 2.55 0 0 0-1.09-.23A2.54 2.54 0 0 0 0 12.04c0 .93.5 1.74 1.24 2.18-.05.26-.08.53-.08.81 0 3.7 4.44 6.7 9.91 6.7 5.47 0 9.91-3 9.91-6.7 0-.28-.03-.55-.08-.81A2.54 2.54 0 0 0 24 12.07ZM6.67 13.78a1.45 1.45 0 1 1 2.9 0 1.45 1.45 0 0 1-2.9 0Zm8.85 4.39c-1.08 1.08-2.85 1.15-3.52 1.15s-2.44-.07-3.52-1.15a.46.46 0 0 1 .65-.65c.78.78 2.04.88 2.87.88s2.09-.1 2.87-.88a.46.46 0 0 1 .65.65Zm-.19-2.94a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9Z" />
        </svg>
      ),
    },
    {
      id: "pinterest",
      name: "Pinterest",
      hoverStyle: "hover:bg-[#E60023] hover:text-white hover:border-[#E60023]",
      onClick: () =>
        openPopup(
          `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
            getShareUrl()
          )}&description=${encodeURIComponent(title)}`
        ),
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
      ),
    },
    {
      id: "copy",
      name: copied ? "Copied" : "Copy Link",
      hoverStyle: "hover:bg-[#057A55] hover:text-[#00F090] hover:border-[#057A55]",
      onClick: handleCopy,
      icon: copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />,
    },
    {
      id: "more",
      name: "More",
      hoverStyle: "hover:bg-[#042419] hover:text-[#00F090] hover:border-[#042419]",
      onClick: handleMoreShare,
      icon: <MoreHorizontal className="w-4 h-4" />,
    },
  ];

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title="Share"
        aria-label="Share"
        aria-expanded={open}
        className={`w-10 h-10 rounded-none inline-flex items-center justify-center border transition cursor-pointer ${
          open
            ? "bg-[#042419] text-[#00F090] border-[#042419]"
            : "bg-[#F8FAFC] hover:bg-gray-100 text-[#042419] border-gray-300 hover:border-[#057A55]"
        }`}
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <Share2 className="w-4 h-4 text-[#057A55]" />
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full mt-2 z-30 bg-white border border-gray-300 border-t-2 border-t-[#057A55] p-1.5 shadow-lg rounded-none flex flex-row-reverse items-center gap-1.5 w-max"
        >
          {shareItems.map((item) => {
            const isCopiedItem = item.id === "copy" && copied;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                title={item.name}
                aria-label={item.name}
                className={`w-9 h-9 rounded-none inline-flex items-center justify-center border transition cursor-pointer ${
                  isCopiedItem
                    ? "bg-[#057A55] text-[#00F090] border-[#057A55]"
                    : `bg-[#F8FAFC] text-[#042419] border-gray-200 ${item.hoverStyle}`
                }`}
              >
                {item.icon}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}