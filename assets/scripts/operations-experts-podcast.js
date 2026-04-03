// ============================================================
// Operations Experts Podcast — RSS Feed Handler
// McClaskey Excellence Institute
//
// Enqueued via: template-operations-experts-podcast.php
// Stored at:    assets/scripts/operations-experts-podcast.js
//
// Functionality:
//   - Fetches episodes from RSS feed via RSS2JSON API (primary)
//   - Falls back to AllOrigins proxy with iTunes namespace parsing
//   - Renders episode cards into #oep-episodes-list
//   - Marks episodes published within the last 7 days as NEW
// ============================================================

const RSS_FEED_URL = "https://anchor.fm/s/105eedd50/podcast/rss";
const EPISODES_TO_SHOW = 10;


// ------------------------------------------------------------
// Method 1: RSS2JSON API — primary fetch method
// Extracts episode images via iTunes namespace
// ------------------------------------------------------------
async function fetchPodcastEpisodesRSS2JSON() {
  try {
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
      RSS_FEED_URL
    )}&count=${EPISODES_TO_SHOW}`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch RSS feed via RSS2JSON");
    }

    const data = await response.json();

    if (data.status !== "ok") {
      throw new Error("RSS2JSON returned error status");
    }

    // Use channel image as fallback if episode has no image
    const channelImage = data.feed?.image || "";

    const episodes = data.items.map((item) => {
      let episodeImage = null;

      // 1. Try thumbnail (RSS2JSON extracts iTunes image here)
      if (item.thumbnail && item.thumbnail !== "") {
        episodeImage = item.thumbnail;
      }

      // 2. Try enclosure link if it is an image type
      if (!episodeImage && item.enclosure?.link) {
        const enclosureUrl = item.enclosure.link;
        const enclosureType = item.enclosure.type || "";
        if (enclosureType.includes("image")) {
          episodeImage = enclosureUrl;
        }
      }

      // 3. Check for an image tag inside the content HTML
      if (!episodeImage && item.content) {
        const imgMatch = item.content.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch) {
          episodeImage = imgMatch[1];
        }
      }

      // 4. Fall back to channel image
      if (!episodeImage) {
        episodeImage = channelImage;
      }

      return {
        title: item.title || "Untitled Episode",
        description: item.description || item.content || "",
        pubDate: item.pubDate || "",
        link: item.link || item.guid || "#",
        image: episodeImage,
        duration: item.itunes?.duration || "",
        guid: item.guid || item.link,
      };
    });

    console.log(
      "Operations Experts: fetched episodes via RSS2JSON:",
      episodes.length
    );
    return episodes;

  } catch (error) {
    console.error("RSS2JSON method failed:", error);
    return null;
  }
}


// ------------------------------------------------------------
// Method 2: AllOrigins proxy — fallback with iTunes namespace
// ------------------------------------------------------------
async function fetchPodcastEpisodesAllOrigins() {
  try {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
      RSS_FEED_URL
    )}`;

    const response = await fetch(proxyUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch via AllOrigins proxy");
    }

    const data = await response.json();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(data.contents, "text/xml");

    const parserError = xmlDoc.querySelector("parsererror");
    if (parserError) {
      throw new Error("XML parsing error");
    }

    // Resolve channel image as fallback
    let channelImage = null;

    const itunesChannelImage = xmlDoc.getElementsByTagNameNS(
      "http://www.itunes.com/dtds/podcast-1.0.dtd",
      "image"
    );
    if (itunesChannelImage.length > 0) {
      channelImage = itunesChannelImage[0].getAttribute("href");
    }

    if (!channelImage) {
      const regularImage = xmlDoc.querySelector("channel > image > url");
      channelImage = regularImage?.textContent || "";
    }

    const items = xmlDoc.querySelectorAll("item");
    const episodes = [];

    items.forEach((item, index) => {
      if (index >= EPISODES_TO_SHOW) return;

      let episodeImage = null;

      // 1. iTunes episode image (most common for Anchor/Spotify)
      const itunesImage = item.getElementsByTagNameNS(
        "http://www.itunes.com/dtds/podcast-1.0.dtd",
        "image"
      );
      if (itunesImage.length > 0) {
        episodeImage = itunesImage[0].getAttribute("href");
      }

      // 2. Enclosure if it is an image type
      if (!episodeImage) {
        const enclosure = item.querySelector("enclosure");
        if (enclosure) {
          const enclosureUrl = enclosure.getAttribute("url");
          const enclosureType = enclosure.getAttribute("type") || "";
          if (enclosureType.includes("image")) {
            episodeImage = enclosureUrl;
          }
        }
      }

      // 3. Media namespace content or thumbnail
      if (!episodeImage) {
        const mediaContent = item.getElementsByTagNameNS(
          "http://search.yahoo.com/mrss/",
          "content"
        );
        if (mediaContent.length > 0) {
          episodeImage = mediaContent[0].getAttribute("url");
        }
      }

      if (!episodeImage) {
        const mediaThumbnail = item.getElementsByTagNameNS(
          "http://search.yahoo.com/mrss/",
          "thumbnail"
        );
        if (mediaThumbnail.length > 0) {
          episodeImage = mediaThumbnail[0].getAttribute("url");
        }
      }

      // 4. Fall back to channel image
      if (!episodeImage) {
        episodeImage = channelImage;
      }

      episodes.push({
        title: item.querySelector("title")?.textContent || "Untitled Episode",
        description: item.querySelector("description")?.textContent || "",
        pubDate: item.querySelector("pubDate")?.textContent || "",
        link:
          item.querySelector("link")?.textContent ||
          item.querySelector("guid")?.textContent ||
          "#",
        image: episodeImage,
        duration:
          item.getElementsByTagNameNS(
            "http://www.itunes.com/dtds/podcast-1.0.dtd",
            "duration"
          )[0]?.textContent || "",
        guid: item.querySelector("guid")?.textContent || "",
      });
    });

    console.log(
      "Operations Experts: fetched episodes via AllOrigins:",
      episodes.length
    );
    return episodes;

  } catch (error) {
    console.error("AllOrigins method failed:", error);
    return null;
  }
}


// ------------------------------------------------------------
// Main fetch with fallback chain
// ------------------------------------------------------------
async function fetchPodcastEpisodes() {
  console.log("Operations Experts: starting episode fetch...");

  // Primary: RSS2JSON
  let episodes = await fetchPodcastEpisodesRSS2JSON();
  if (episodes && episodes.length > 0) {
    return episodes;
  }

  console.log("Operations Experts: RSS2JSON failed, trying AllOrigins...");

  // Fallback: AllOrigins proxy
  episodes = await fetchPodcastEpisodesAllOrigins();
  if (episodes && episodes.length > 0) {
    return episodes;
  }

  console.error("Operations Experts: all fetch methods failed.");
  return [];
}


// ------------------------------------------------------------
// Utility: format a date string to "Month DD, YYYY"
// ------------------------------------------------------------
function formatDate(dateString) {
  try {
    const options = { year: "numeric", month: "long", day: "numeric" };
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      return "Recently";
    }

    return date.toLocaleDateString("en-US", options);
  } catch (error) {
    return "Recently";
  }
}


// ------------------------------------------------------------
// Utility: strip HTML tags from a string
// ------------------------------------------------------------
function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}


// ------------------------------------------------------------
// Utility: truncate plain text to a maximum character count
// ------------------------------------------------------------
function truncateText(text, maxLength = 200) {
  const cleanText = stripHtml(text);
  if (cleanText.length <= maxLength) {
    return cleanText;
  }
  return cleanText.substr(0, maxLength).trim() + "...";
}


// ------------------------------------------------------------
// Utility: determine if an episode published within 7 days
// ------------------------------------------------------------
function isNewEpisode(pubDate) {
  try {
    const episodeDate = new Date(pubDate);
    const now = new Date();
    const daysDiff = (now - episodeDate) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7 && daysDiff >= 0;
  } catch (error) {
    return false;
  }
}


// ------------------------------------------------------------
// Utility: validate and return a usable image URL
// ------------------------------------------------------------
function getValidImageUrl(imageUrl) {
  if (!imageUrl || imageUrl === "") {
    return "";
  }

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://")
  ) {
    return imageUrl;
  }

  return "";
}


// ------------------------------------------------------------
// Render episodes into #oep-episodes-list
// Class names match template-operations-experts-podcast.php
// and assets/styles/operations-experts-podcast.css
// ------------------------------------------------------------
function renderEpisodes(episodes) {
  const container = document.getElementById("oep-episodes-list");

  if (!container) {
    console.error("Operations Experts: #oep-episodes-list not found in DOM.");
    return;
  }

  if (!episodes || episodes.length === 0) {
    container.innerHTML = `
      <div class="oep-loading">
        <p>Unable to load episodes at this time.</p>
        <p>
          Please visit our
          <a href="https://open.spotify.com/show/00IlbNyMAOiWGj5lBHCm7H"
             target="_blank" rel="noopener noreferrer">Spotify page</a>
          to listen.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";

  episodes.forEach((episode) => {
    const isNew = isNewEpisode(episode.pubDate);
    const validImageUrl = getValidImageUrl(episode.image);

    const card = document.createElement("div");
    card.className = "oep-episode-card";

    const imgHtml = validImageUrl
      ? `<img
           src="${validImageUrl}"
           alt="${episode.title}"
           class="oep-episode-image"
           loading="lazy"
           onerror="this.style.display='none';"
         />`
      : "";

    const newBadgeHtml = isNew
      ? `<span class="oep-new-badge">NEW</span>`
      : "";

    card.innerHTML = `
      ${imgHtml}
      <div class="oep-episode-content">
        <p class="oep-episode-date">${formatDate(episode.pubDate)}</p>
        <h3 class="oep-episode-title">
          ${episode.title}${newBadgeHtml}
        </h3>
        <p class="oep-episode-description">
          ${truncateText(episode.description, 200)}
        </p>
        <a
          href="${episode.link}"
          class="oep-episode-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          &#9654;&nbsp; VIEW EPISODE
        </a>
      </div>
    `;

    container.appendChild(card);
  });

  console.log(
    "Operations Experts: rendered",
    episodes.length,
    "episodes."
  );
}


// ------------------------------------------------------------
// Initialise on DOM ready
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("oep-episodes-list");

  if (!container) {
    // Not on the podcast page — exit silently
    return;
  }

  // Show loading state
  container.innerHTML = '<div class="oep-loading">Loading episodes&hellip;</div>';

  try {
    const episodes = await fetchPodcastEpisodes();
    renderEpisodes(episodes);
  } catch (error) {
    console.error("Operations Experts: fatal error loading episodes:", error);
    container.innerHTML = `
      <div class="oep-loading">
        <p>Unable to load episodes. Please try refreshing the page.</p>
        <p>
          <a href="https://open.spotify.com/show/00IlbNyMAOiWGj5lBHCm7H"
             target="_blank" rel="noopener noreferrer">
            Listen on Spotify
          </a>
        </p>
      </div>
    `;
  }
});
