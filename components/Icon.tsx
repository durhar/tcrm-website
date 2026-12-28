const paths = {
  church: <path d="M12 2v5M9.500 4.500h5M12 7l-5 4v10h10V11zM7 13l-4 3v5h4M17 13l4 3v5h-4M10.500 21v-4a1.500 1.500 0 0 1 3 0v4" />,
  children: <path d="M8 9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM17 11.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.500 20v-3.500a4.500 4.500 0 0 1 9 0V20M14.500 14.800a3.500 3.500 0 0 1 6 2.500V20" />,
  book: <path d="M12 6.500C10 5 7 4.500 3 5v13.500c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500V5c-4-.5-7 0-9 1.500zm0 0V20M16.500 8.500v5M14.500 10.300h4" />,
  pin: <path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" />,
  play: <path d="M8 5.500v13l10.500-6.500z" fill="currentColor" />,
  youtube: <path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800A26 26 0 0 0 2 12c0 1.600.1 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.3-1.600.4-3.200.4-4.800s-.1-3.200-.4-4.800zM10 15V9l5.200 3z" fill="currentColor" stroke="none" />,
};
export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
