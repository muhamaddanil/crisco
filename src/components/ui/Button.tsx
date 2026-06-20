import Link from "next/link";
import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonBaseProps = {
  variant?: "primary" | "dark" | "outline" | "ghost";
  size?: "md" | "lg";
  children: React.ReactNode;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type ButtonAsLink = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles = {
  primary: "bg-[#A6D616] text-[#131313] hover:bg-[#b8e81a] active:bg-[#93bf14]",
  dark: "bg-[#131313] text-[#FAFAFA] hover:bg-[#2a2a2a] active:bg-[#0a0a0a]",
  outline: "bg-white border border-[#DADAD2] text-[#131313] hover:border-[#A6D616] hover:text-[#A6D616]",
  ghost: "bg-[#FBFFF7] border border-[#DADAD2] text-[#131313] hover:bg-[#f0f7e0] hover:border-[#A6D616]",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium text-[18px] leading-[26px] tracking-[-0.54px] rounded-[12px] transition-all duration-300 whitespace-nowrap hover:scale-[1.03] active:scale-[0.97]";
  const sizeClasses = size === "lg" ? "px-8 py-4" : "px-6 py-4";
  const classes = `${baseClasses} ${sizeClasses} ${variantStyles[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
