"use client";

import Link from "next/link";
import { useRef, useLayoutEffect, useState, ReactNode } from "react";

export type BrandButtonVariant = "primary" | "outline" | "whatsapp" | "dark";
export type BrandButtonSize = "sm" | "md";

interface BaseProps {
  variant?: BrandButtonVariant;
  size?: BrandButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = BaseProps & {
  href?: never;
  external?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export type BrandButtonProps = LinkProps | NativeButtonProps;

function RightCap({
  height,
  capClassName,
  gemColor = "#EBBC02",
}: {
  height: number;
  capClassName: string;
  gemColor?: string;
}) {
  const width = height === 40 ? 32 : 36;
  return (
    <svg
      viewBox="0 0 36 46"
      preserveAspectRatio="none"
      style={{ height: `${height}px`, width: `${width}px` }}
      className={`shrink-0 -ml-[1px] block overflow-visible ${capClassName}`}
      aria-hidden="true"
    >
      <path
        d="M 0 0 L 36 0 L 21 15 L 11 15 L 5 25 L 12 46 L 0 46 Z"
        fill="currentColor"
      />
      <path
        d="M 14 18 L 22 18 L 22 33 L 15 43 L 9 25 Z"
        fill={gemColor}
        className="transition-transform duration-200 group-hover:translate-x-[2px]"
      />
    </svg>
  );
}

function buildOutlinePath(w: number, h: number) {
  const s = h / 46;
  const sw = 0.9;
  const top = sw / 2;
  const bot = h - sw / 2;
  const r = (bot - top) / 2;
  const base = w - 36 * s;

  const p1x = (base + 34.2 * s).toFixed(2);
  const p2x = (base + 20.6 * s).toFixed(2);
  const p2y = (14.25 * s).toFixed(2);
  const p3x = (base + 10.6 * s).toFixed(2);
  const p4x = (base + 4.2 * s).toFixed(2);
  const p4y = (24.9 * s).toFixed(2);
  const p5x = (base + 11 * s).toFixed(2);

  return `M ${r.toFixed(2)} ${top} L ${p1x} ${top} L ${p2x} ${p2y} L ${p3x} ${p2y} L ${p4x} ${p4y} L ${p5x} ${bot} L ${r.toFixed(2)} ${bot} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${r.toFixed(2)} ${top} Z`;
}

function buildGemPath(w: number, h: number) {
  const s = h / 46;
  const base = w - 36 * s;
  return `M ${(base + 14 * s).toFixed(2)} ${(18 * s).toFixed(2)} L ${(base + 22 * s).toFixed(2)} ${(18 * s).toFixed(2)} L ${(base + 22 * s).toFixed(2)} ${(33 * s).toFixed(2)} L ${(base + 15 * s).toFixed(2)} ${(43 * s).toFixed(2)} L ${(base + 9 * s).toFixed(2)} ${(25 * s).toFixed(2)} Z`;
}

export default function BrandButton(props: BrandButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const height = size === "sm" ? 40 : 46;
  const padL = size === "sm" ? "pl-5" : "pl-6";
  const padR = size === "sm" ? "pr-2" : "pr-2.5";
  const outlinePadR = size === "sm" ? "pr-10" : "pr-11";
  const textSize = size === "sm" ? "text-[13px]" : "text-[13.5px]";

  const contentRef = useRef<HTMLSpanElement>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>(size === "sm" ? 136 : 164);

  useLayoutEffect(() => {
    if (variant !== "outline") return;
    const el = contentRef.current;
    if (!el) return;
    const update = () => {
      const next = Math.max(110, Math.ceil(el.getBoundingClientRect().width));
      setMeasuredWidth(next);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, children, size]);

  const wrapperCls = `group inline-flex items-stretch transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none cursor-pointer shrink-0 ${
    variant === "outline" ? "relative" : ""
  } ${className}`;

  const solidStyles: Record<
    Exclude<BrandButtonVariant, "outline">,
    { body: string; cap: string }
  > = {
    primary: {
      body: "bg-[#07549E] group-hover:bg-[#054482] text-white font-semibold",
      cap: "text-[#07549E] group-hover:text-[#054482] transition-colors",
    },
    whatsapp: {
      body: "bg-[#12803B] group-hover:bg-[#0E6B30] text-white font-semibold",
      cap: "text-[#12803B] group-hover:text-[#0E6B30] transition-colors",
    },
    dark: {
      body: "bg-[#0B1220] group-hover:bg-[#131F35] text-white font-semibold",
      cap: "text-[#0B1220] group-hover:text-[#131F35] transition-colors",
    },
  };

  const inner =
    variant === "outline" ? (
      <>
        <svg
          viewBox={`0 0 ${measuredWidth} ${height}`}
          style={{ width: `${measuredWidth}px`, height: `${height}px` }}
          className="block overflow-visible shrink-0"
          aria-hidden="true"
        >
          <path
            d={buildOutlinePath(measuredWidth, height)}
            fill="#FFFFFF"
            stroke="rgba(7, 84, 158, 0.55)"
            strokeWidth="0.9"
            strokeLinejoin="miter"
            className="transition-all duration-200 group-hover:fill-[#F5F9FF] group-hover:stroke-[#07549E]"
          />
          <path
            d={buildGemPath(measuredWidth, height)}
            fill="#EBBC02"
            className="transition-transform duration-200 group-hover:translate-x-[2px]"
          />
        </svg>
        <span
          ref={contentRef}
          style={{ height: `${height}px` }}
          className={`absolute inset-y-0 left-0 inline-flex items-center whitespace-nowrap gap-2 ${padL} ${outlinePadR} ${textSize} font-medium text-[#111315] pointer-events-none`}
        >
          {children}
        </span>
      </>
    ) : (
      <>
        <span
          style={{ height: `${height}px` }}
          className={`inline-flex items-center whitespace-nowrap gap-2 ${padL} ${padR} rounded-l-full ${textSize} transition-colors ${solidStyles[variant].body}`}
        >
          {children}
        </span>
        <RightCap height={height} capClassName={solidStyles[variant].cap} />
      </>
    );

  if (props.href !== undefined) {
    const isExternal =
      props.external ||
      props.href.startsWith("http") ||
      props.href.startsWith("tel:") ||
      props.href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          href={props.href}
          target={props.href.startsWith("http") ? "_blank" : undefined}
          rel={props.href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={props.onClick}
          className={wrapperCls}
          style={{ height: `${height}px` }}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        onClick={props.onClick}
        className={wrapperCls}
        style={{ height: `${height}px` }}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      className={wrapperCls}
      style={{ height: `${height}px` }}
    >
      {inner}
    </button>
  );
}
