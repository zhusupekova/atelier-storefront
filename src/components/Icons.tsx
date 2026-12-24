import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const baseProps = (size = 22) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export const IconMenu: React.FC<IconProps> = ({ size, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M3 6h18M3 12h18M3 18h12" />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({ size, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </svg>
);

export const IconUser: React.FC<IconProps> = ({ size, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);

export const IconHeart: React.FC<IconProps & { filled?: boolean }> = ({ size, className, filled }) => (
  <svg
    {...baseProps(size)}
    className={className}
    fill={filled ? 'currentColor' : 'none'}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export const IconBag: React.FC<IconProps> = ({ size, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M6 7h12l1.2 13H4.8L6 7z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ size, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconChevronDown: React.FC<IconProps> = ({ size = 10, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={2}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const IconChevronLeft: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={2}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

export const IconChevronRight: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={2}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const IconGlobe: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.6}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 4 5.7 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.7-4-9s1.5-6.4 4-9z" />
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.6}>
    <path d="M4 6h16v12H4z" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);

export const IconPhone: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.6}>
    <path d="M5 4h4l2 5-3 2a13 13 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2A18 18 0 0 1 3 6c0-1 1-2 2-2z" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.6}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconRuler: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.6}>
    <path d="M21.3 8.7L8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4z" />
    <path d="M7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2" />
  </svg>
);

export const IconBell: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.7}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const IconWhatsApp: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.2c.2-.3.5-.3.8-.1l1.1.8c.2.2.3.5.1.8l-.5.6c.4.8 1.2 1.6 2 2l.6-.5c.3-.2.6-.1.8.1l.8 1.1c.2.3.2.6-.1.8-.6.6-1.5.7-2.4.4-2.1-.8-3.8-2.5-4.6-4.6-.3-.9-.2-1.8.4-2.4z" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconArrowUpRight: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.8}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export const IconCopy: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={1.7}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className} strokeWidth={2.2}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const IconSocial: React.FC<{ icon: 'instagram' | 'tiktok' | 'youtube' | 'telegram'; size?: number }> = ({
  icon,
  size = 16,
}) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };
  if (icon === 'instagram') {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (icon === 'tiktok') {
    return (
      <svg {...props}>
        <path d="M16.5 3c.4 2.3 1.8 3.7 4 3.9v3c-1.6 0-3-.5-4-1.3v6.6a5.9 5.9 0 1 1-5.9-5.9c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.9 2.7V3h3z" />
      </svg>
    );
  }
  if (icon === 'telegram') {
    return (
      <svg {...props}>
        <path d="M21.4 4.3L2.8 11.5c-.9.35-.88 1.63.04 1.93l4.6 1.5 1.8 5.6c.26.82 1.32 1.03 1.87.38l2.58-3 4.86 3.55c.75.55 1.81.14 2-.77l2.9-14.5c.22-1.1-.86-2-1.9-1.6zM9.2 14.3l8.9-5.6-6.9 7.2-.3 3.2-1.7-4.8z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
};
