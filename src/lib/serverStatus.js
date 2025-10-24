export async function fetchServerStatus(host) {
  try {
    const r = await fetch(`https://api.mcsrvstat.us/2/${host}`);
    const d = await r.json();
    return {
      online: !!d?.online,
      players: d?.players?.online ?? 0,
      version: Array.isArray(d?.version) ? d.version[0] : d?.version || "—",
    };
  } catch (e) {
    return { online: false, players: 0, version: "—" };
  }
}
