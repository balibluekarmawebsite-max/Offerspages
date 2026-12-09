import {
  BookOpen,
  CalendarDays,
  Compass,
  ConciergeBell,
  Facebook,
  Globe2,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { IconName, SocialType } from "./types";

export const tileIcons: Record<IconName, LucideIcon> = {
  book: BookOpen,
  concierge: ConciergeBell,
  calendar: CalendarDays,
  sparkles: Sparkles,
  contact: MessageCircle,
  globe: Globe2,
  restaurant: Utensils,
  spa: Leaf,
  experiences: Compass,
  magazine: BookOpen,
  map: MapPin,
  phone: Phone,
};

export const socialIcons: Record<SocialType, LucideIcon> = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  facebook: Facebook,
  map: MapPin,
  email: Mail,
  phone: Phone,
};
