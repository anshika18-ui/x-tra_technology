import type { SVGProps } from "react";

function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export const PhoneIcon = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M21 16.6v3a2 2 0 0 1-2.2 2A18.6 18.6 0 0 1 2.4 5.2 2 2 0 0 1 4.4 3h3a1.5 1.5 0 0 1 1.5 1.3c.1 1 .4 1.9.7 2.8a1.5 1.5 0 0 1-.4 1.6L8 9.9a14 14 0 0 0 6.1 6.1l1.2-1.2a1.5 1.5 0 0 1 1.6-.4c.9.3 1.8.6 2.8.7a1.5 1.5 0 0 1 1.3 1.5Z" />
  </Icon>
);
export const MenuIcon = ({
  open,
  ...props
}: { open: boolean } & SVGProps<SVGSVGElement>) => (
  <Icon width={24} height={24} {...props}>
    <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
  </Icon>
);
export const ArrowIcon = (props: SVGProps<SVGSVGElement>) => (
  <Icon width={18} height={18} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);
export const PlusIcon = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M5 12h14" />
    <path className="plus-bar" d="M12 5v14" />
  </Icon>
);
