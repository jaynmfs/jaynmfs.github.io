/**
 * The first letters of the first two words when both are Latin ("Jannarong Panpetch" → "JP");
 * otherwise the first letter.
 */
export function avatarInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = Array.from(words[0] ?? '')[0] ?? '';
  const second = Array.from(words[1] ?? '')[0] ?? '';
  return /^[a-z]$/i.test(first) && /^[a-z]$/i.test(second)
    ? `${first}${second}`.toUpperCase()
    : first;
}

/** The profile photo. The initials sit behind it, so they show without a photo. */
export function ProfileAvatar({ src, name }: { src?: string; name: string }) {
  return (
    <span className="avatar" aria-hidden={src ? undefined : true}>
      <span aria-hidden="true">{avatarInitials(name)}</span>
      {src && (
        <img
          src={src}
          alt={`${name}, profile photo`}
          className="avatar-photo"
          width={112}
          height={112}
          decoding="async"
          fetchPriority="high"
        />
      )}
    </span>
  );
}
