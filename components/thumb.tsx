import Image, { type StaticImageData } from "next/image";
import { Icon } from "@/components/icon";
import type { SolarIconName } from "@/lib/icons.generated";

type Props = {
  alt: string;
  light?: StaticImageData;
  /** Optional dark-theme version of the screenshot. */
  dark?: StaticImageData;
  /** Shown when there is no screenshot. */
  icon: SolarIconName;
  note: string;
  className?: string;
  /** Fit the whole screenshot inside the frame on this background, instead of cropping it. */
  containOn?: string;
};

// A screenshot in a fixed-ratio frame, or a quiet placeholder when there is none.
export function Thumb({ alt, light, dark, icon, note, className = "aspect-[16/10]", containOn }: Props) {
  const fit = containOn ? "object-contain object-center" : "object-cover object-top";
  return (
    <div className={`thumb ${className}`} style={containOn ? { background: containOn } : undefined}>
      {light ? (
        <>
          <Image
            src={light}
            alt={alt}
            sizes="(min-width: 640px) 24rem, 100vw"
            className={`size-full ${fit} ${dark ? "dark:hidden" : ""}`}
          />
          {dark && (
            <Image
              src={dark}
              alt={alt}
              sizes="(min-width: 640px) 24rem, 100vw"
              className={`hidden size-full ${fit} dark:block`}
            />
          )}
        </>
      ) : (
        <div className="grid size-full place-items-center content-center gap-2 text-center">
          <Icon name={icon} className="size-7 text-subtle" />
          <p className="px-6 text-xs text-subtle">{note}</p>
        </div>
      )}
    </div>
  );
}
