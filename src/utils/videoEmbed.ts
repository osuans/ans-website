/**
 * Turn a YouTube or Vimeo page link into its embeddable player URL.
 * Returns undefined for links we don't recognise.
 */
export function toEmbedUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return undefined;
  }
  const host = parsed.hostname.replace(/^(www\.|m\.)/, '');

  if (host === 'youtu.be') {
    const id = parsed.pathname.slice(1).split('/')[0];
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const v = parsed.searchParams.get('v');
    if (v) return `https://www.youtube-nocookie.com/embed/${v}`;
    const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/);
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : undefined;
  }
  // SharePoint / OneDrive "Embed" links (Stream → Share → Embed code).
  // Regular stream.aspx share links can't be framed, so they fall through.
  if (host.endsWith('.sharepoint.com') && parsed.pathname.endsWith('/_layouts/15/embed.aspx')) {
    return parsed.toString();
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = parsed.pathname.match(/(\d+)/);
    return match ? `https://player.vimeo.com/video/${match[1]}` : undefined;
  }
  return undefined;
}
