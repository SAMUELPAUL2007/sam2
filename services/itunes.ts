
export const searchSongs = async (term: string) => {
  try {
    const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&limit=25`);
    const data = await response.json();
    return data.results.map((item: any) => ({
      id: item.trackId.toString(),
      title: item.trackName,
      artist: item.artistName,
      cover: item.artworkUrl100.replace('100x100bb', '400x400bb'),
      url: item.previewUrl,
      duration: formatDuration(item.trackTimeMillis)
    }));
  } catch (error) {
    console.error("iTunes search failed", error);
    return [];
  }
};

const formatDuration = (ms: number) => {
  const minutes = Math.floor(ms / 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(0);
  return `${minutes}:${Number(seconds) < 10 ? '0' : ''}${seconds}`;
};
