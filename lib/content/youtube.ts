import { getSettings, getVideos } from "./store";
import { youtubeId, type Video } from "./schemas";

const ONE_HOUR = 3600;
const channelIds = new Map<string, string>();

async function channelIdOf(channel: string): Promise<string | null> {
  const direct = channel.match(/\/channel\/(UC[\w-]{22})/)?.[1];
  if (direct) return direct;
  const cached = channelIds.get(channel);
  if (cached) return cached;
  const html = await (await fetch(channel, { headers: { "user-agent": "Mozilla/5.0" }, next: { revalidate: 86400 } })).text();
  const id = html.match(/channel\/(UC[\w-]{22})/)?.[1] ?? null;
  if (id) channelIds.set(channel, id);
  return id;
}

// Latest uploads of the YouTube channel from its public feed (no API key). Any failure just means no channel videos.
async function channelVideos(channel: string): Promise<Video[]> {
  try {
    const id = await channelIdOf(channel);
    if (!id) return [];
    const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { next: { revalidate: ONE_HOUR } })).text();
    const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return [...xml.matchAll(/<entry>[\s\S]*?<yt:videoId>([\w-]{11})<\/yt:videoId>[\s\S]*?<title>([\s\S]*?)<\/title>/g)].map((m) => ({
      id: `yt-${m[1]}`, title: decode(m[2]), url: `https://www.youtube.com/watch?v=${m[1]}`, detail: "", order: 0, published: true,
    }));
  } catch (e) {
    console.error("youtube feed failed:", e instanceof Error ? e.message : "unknown error");
    return [];
  }
}

// Videos added in admin first, then the channel's latest uploads that are not already listed.
export async function getAllVideos(): Promise<{ videos: Video[]; channel: string }> {
  const [added, settings] = await Promise.all([getVideos(), getSettings()]);
  const channel = settings.youtubeChannel;
  const fromChannel = channel ? await channelVideos(channel) : [];
  const seen = new Set(added.map((v) => youtubeId(v.url)));
  return { videos: [...added, ...fromChannel.filter((v) => !seen.has(youtubeId(v.url)))], channel };
}
