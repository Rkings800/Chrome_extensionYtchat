// Content script for YouTube page interaction
// Detects video context and can communicate with popup
// EXtract data from youtube page by the help of API 


console.log('YouTube Chat Content Script loaded');

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideoContext') {
    const videoId = extractVideoId(sender.tab.url);
    if (videoId) {
      // Try to get transcript from page
      const transcript = getVideoTranscript();
      // Ensure we always return a string, not an array of URLs
      const transcriptString = typeof transcript === 'string' ? transcript : 
        (Array.isArray(transcript) ? (transcript[0] || '') : '');
      sendResponse({ videoId, transcript: transcriptString });
    } else {
      sendResponse({ videoId: null, transcript: null });
    }
  }
  return true; // Keep message channel open
});

// Extract video ID from current page URL
function extractVideoId() {
  if (!document.location.href) return null;
  const matches = document.location.href.match(/[?&]v=([^&]+)/);
  return matches ? matches[1] : null;
}

// Attempt to get auto-generated captions/transcript
// Returns plain text transcript, or empty string if not available
function getVideoTranscript() {
  // YouTube's auto-generated captions are available in the caption track
  const captionElement = document.querySelector('ytd-caption-shelf-element');
  if (captionElement) {
    const tracks = document.querySelectorAll('track[kind="captions"]');
    if (tracks.length > 0) {
      // Return the subtitle text attribute
      return tracks[0].getAttribute('subtitle') || '';
    }
  }

  // Look for caption data in player response
  const playerResponse = window.ytInitialPlayerResponse;
  if (playerResponse && playerResponse.captions) {
    // Return the baseEndpoint list as a string, or empty
    const subtitles = playerResponse.captions.subtitles;
    if (subtitles && subtitles.length > 0) {
      // Return the first available subtitle track's baseEndpoint
      return subtitles[0].baseEndpoint || '';
    }
  }

  // Fallback: try to extract from the caption element's text content
  const captionDiv = document.querySelector('.caption');
  if (captionDiv) {
    return captionDiv.innerText || '';
  }

  return null;
}

// Export for use by popup
window.YouTubeChat = {
  extractVideoId,
  getVideoTranscript
};