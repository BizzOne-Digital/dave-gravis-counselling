import {
  Flower2, Heart, Sprout, Layers, Mountain, Laptop, MapPin, ShieldCheck, Award, Phone, Mail, MessageCircle, Search,
  Video, Sparkles, Leaf, Users, CalendarCheck, HandHeart, Compass, Sun, BookOpen, HeartHandshake, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  flower: Flower2, heart: Heart, sprout: Sprout, layers: Layers, mountain: Mountain, laptop: Laptop, map: MapPin,
  shield: ShieldCheck, award: Award, phone: Phone, mail: Mail, message: MessageCircle, search: Search, video: Video,
  sparkles: Sparkles, leaf: Leaf, users: Users, calendar: CalendarCheck, hand: HandHeart, compass: Compass, sun: Sun,
  book: BookOpen, handshake: HeartHandshake,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] || Leaf;
  return <C className={className} aria-hidden="true" strokeWidth={1.6} />;
}
