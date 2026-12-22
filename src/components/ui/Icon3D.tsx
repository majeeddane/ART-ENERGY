import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  CalendarCheck,
  Camera,
  ChartColumn,
  Clapperboard,
  Eye,
  Film,
  Handshake,
  Image as ImageIcon,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  Mic,
  PencilLine,
  PenTool,
  Phone,
  Search,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Icon3DName =
  | "light-bulb"
  | "rocket"
  | "megaphone"
  | "bullseye"
  | "movie-camera"
  | "clapper-board"
  | "video-camera"
  | "camera"
  | "palette"
  | "bar-chart"
  | "pencil"
  | "eye"
  | "handshake"
  | "trophy"
  | "speech"
  | "envelope"
  | "telephone"
  | "microphone"
  | "film-frames"
  | "framed-picture"
  | "sparkles"
  | "star"
  | "briefcase"
  | "calendar"
  | "magnifier"
  | "chart-up"
  | "money-bag";

/**
 * One professional line-icon system for the whole site.
 *
 * The previous Fluent-emoji artwork mixed bright, unrelated colours and read
 * as clip-art beside the petrol/gold identity. Every mark now shares the
 * same Lucide stroke weight and brand colour; large decorative marks sit in
 * the same deep-petrol disc with a fine gold ring. The component name and
 * props are kept so existing sections do not need to change their API.
 */
const icons: Record<Icon3DName, LucideIcon> = {
  "light-bulb": Lightbulb,
  // Mission / launch is expressed as a target, not a cartoon rocket.
  rocket: Target,
  megaphone: Megaphone,
  bullseye: Target,
  "movie-camera": Video,
  "clapper-board": Clapperboard,
  "video-camera": Video,
  camera: Camera,
  // Identity work is a pen-tool mark rather than a painter's palette.
  palette: PenTool,
  "bar-chart": ChartColumn,
  pencil: PencilLine,
  eye: Eye,
  handshake: Handshake,
  trophy: Award,
  speech: MessageCircle,
  envelope: Mail,
  telephone: Phone,
  microphone: Mic,
  "film-frames": Film,
  "framed-picture": ImageIcon,
  sparkles: Sparkles,
  star: Star,
  briefcase: Briefcase,
  calendar: CalendarCheck,
  magnifier: Search,
  "chart-up": TrendingUp,
  "money-bag": Wallet,
};


export function Icon3D({
  name,
  size = 48,
  className,
  alt = "",
}: {
  name: Icon3DName;
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  const Icon = icons[name];
  const large = size >= 56;

  if (!large) {
    return (
      <Icon
        width={size}
        height={size}
        strokeWidth={1.65}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          "shrink-0 select-none text-gold-600 dark:text-gold-300",
          className,
        )}
        style={{ width: size, height: size }}
      />
    );
  }

  const inner = Math.round(size * 0.52);
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-full",
        "border border-gold-500/45 bg-[radial-gradient(circle_at_32%_24%,#155263_0%,#0B2730_58%,#04181E_100%)]",
        "text-gold-300 shadow-[0_22px_45px_-22px_rgba(4,24,30,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <span
        aria-hidden
        className="absolute inset-[7%] rounded-full border border-white/10"
      />
      <span
        aria-hidden
        className="absolute inset-[15%] rounded-full border border-dashed border-gold-500/25"
      />
      <Icon
        width={inner}
        height={inner}
        strokeWidth={1.35}
        aria-hidden
        className="relative"
      />
    </span>
  );
}
