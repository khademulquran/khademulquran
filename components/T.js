const paths = {
  book: "M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1v14",
  heart: "M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 20 12 20z",
  work: "M4 8h16v12H4zM9 8V4h6v4M4 13h16",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a7 7 0 0 1 14 0v1M16 4a4 4 0 0 1 0 7M18 14a7 7 0 0 1 4 6",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  cap: "M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6",
  chat: "M4 20l1.5-4A8 8 0 1 1 8 18.5z",
  check: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6",
};

export default function Icon({ name, size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
