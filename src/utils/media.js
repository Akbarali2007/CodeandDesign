export function resolveImageUrl(source) {
  if (!source) return "";

  const raw =
    typeof source === "string"
      ? source
      : source?.thumbnail?.url ||
        (typeof source?.thumbnail === "string" ? source.thumbnail : "") ||
        source?.coverImage?.url ||
        (typeof source?.coverImage === "string" ? source.coverImage : "") ||
        source?.imageUrl ||
        source?.image ||
        source?.avatarUrl ||
        source?.avatar ||
        (Array.isArray(source?.gallery)
          ? typeof source.gallery[0] === "string"
            ? source.gallery[0]
            : source.gallery[0]?.url || ""
          : "");

  const url = String(raw || "").trim();
  if (!url) return "";

  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  ) {
    return url;
  }

  const apiBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(
    /\/api\/?$/,
    ""
  );
  if (url.startsWith("/uploads") && apiBase) {
    return `${apiBase}${url}`;
  }

  return url.startsWith("/") ? url : `/${url}`;
}