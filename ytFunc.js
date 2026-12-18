export function getYouTubeVideoId(urlString) {
  try {
    const url = new URL(urlString);
    if (url.hostname.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;
      const match = url.pathname.match(/^\/(shorts|embed|live)\/([^/?#]+)/);
      if (match) return match[2];
    }
    if (url.hostname === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || null;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCurrentVideoId() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return null;
  return getYouTubeVideoId(tab.url);
}
