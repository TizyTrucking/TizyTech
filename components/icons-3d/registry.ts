import {
  Instagram, Facebook, Music2, Linkedin, Youtube, Target, Heart, UserPlus, CalendarDays,
  Clapperboard, MessagesSquare, Megaphone, ShieldCheck, BadgeCheck, Landmark, FileText,
  PenTool, Flag, Mail, FileCheck, MapPin, AppWindow, Code, Box, Palette, MonitorSmartphone,
  Rocket, ShoppingCart, LayoutDashboard, Puzzle, Smartphone, BarChart3, Cloud, Settings,
  Plug, Database, Bot, Magnet, Sheet, Zap, Cog, Workflow, Eraser, Wrench, Package,
  ShoppingBag, Store, Tag, ShieldPlus, Handshake, Radar, Contact, Filter, Search, Users,
  MailCheck, Globe, Briefcase, Layers, AtSign, type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { AmazonGlyph, EbayGlyph, EtsyGlyph, RedditGlyph, WalmartGlyph, WhatsAppGlyph, XGlyph, type GlyphProps } from "./glyphs";

export type IconComponent = ComponentType<GlyphProps>;
export interface IconSpec { Icon: IconComponent; from: string; to: string }

const spec = (Icon: IconComponent | LucideIcon, from: string, to: string): IconSpec => ({ Icon: Icon as IconComponent, from, to });

export const iconRegistry = {
  // Social
  instagram: spec(Instagram, "#F9A03F", "#D6249F"),
  facebook: spec(Facebook, "#4C8DF6", "#1858C9"),
  tiktok: spec(Music2, "#2DE2E6", "#FF0050"),
  linkedin: spec(Linkedin, "#3AA0E8", "#0A66C2"),
  youtube: spec(Youtube, "#FF6B6B", "#D90000"),
  target: spec(Target, "#FF8A5C", "#E8322B"),
  heart: spec(Heart, "#FF8FB1", "#E5266A"),
  userPlus: spec(UserPlus, "#7DD3FC", "#0E7AC4"),
  calendar: spec(CalendarDays, "#A78BFA", "#6D3FE0"),
  clapperboard: spec(Clapperboard, "#FBBF24", "#E27A0B"),
  messages: spec(MessagesSquare, "#5EEAD4", "#0E9F8E"),
  whatsapp: spec(WhatsAppGlyph, "#4ADE80", "#15803D"),
  xTwitter: spec(XGlyph, "#4B5563", "#0B0F19"),
  threads: spec(AtSign, "#4B5563", "#0B0F19"),
  reddit: spec(RedditGlyph, "#FF8A5C", "#E03D00"),
  whatsappChannel: spec(Megaphone, "#4ADE80", "#15803D"),
  megaphone: spec(Megaphone, "#FDA4AF", "#E11D48"),
  // LLC
  flagShield: spec(ShieldCheck, "#60A5FA", "#1D3FA8"),
  seal: spec(BadgeCheck, "#FDE047", "#D99A06"),
  bank: spec(Landmark, "#6EE7B7", "#0F8F63"),
  document: spec(FileText, "#BAE6FD", "#3A8FC9"),
  pen: spec(PenTool, "#C4B5FD", "#6A47D6"),
  flag: spec(Flag, "#F87171", "#B91C1C"),
  mail: spec(Mail, "#93C5FD", "#2563EB"),
  fileCheck: spec(FileCheck, "#86EFAC", "#15803D"),
  mapPin: spec(MapPin, "#FCA5A5", "#DC2626"),
  // Web
  browser: spec(AppWindow, "#7DD3FC", "#0E6BA8"),
  code: spec(Code, "#56B4E9", "#0A2647"),
  cube: spec(Box, "#A5B4FC", "#4338CA"),
  palette: spec(Palette, "#F9A8D4", "#C026D3"),
  devices: spec(MonitorSmartphone, "#99F6E4", "#0F766E"),
  rocket: spec(Rocket, "#FDBA74", "#EA580C"),
  cart: spec(ShoppingCart, "#FCD34D", "#D97706"),
  layout: spec(LayoutDashboard, "#93C5FD", "#1D4ED8"),
  // Software
  puzzle: spec(Puzzle, "#86EFAC", "#16A34A"),
  phone: spec(Smartphone, "#C4B5FD", "#7C3AED"),
  chart: spec(BarChart3, "#7DD3FC", "#0369A1"),
  cloud: spec(Cloud, "#BAE6FD", "#38A3E0"),
  gear: spec(Settings, "#CBD5E1", "#475569"),
  plug: spec(Plug, "#FDE68A", "#CA8A04"),
  database: spec(Database, "#A7F3D0", "#047857"),
  // Automation
  bot: spec(Bot, "#7DD3FC", "#1B76B3"),
  magnet: spec(Magnet, "#FCA5A5", "#B91C1C"),
  sheet: spec(Sheet, "#86EFAC", "#15803D"),
  bolt: spec(Zap, "#FDE047", "#EA8A00"),
  gears: spec(Cog, "#A5B4FC", "#3730A3"),
  workflow: spec(Workflow, "#5EEAD4", "#0F766E"),
  broom: spec(Eraser, "#F9A8D4", "#BE185D"),
  wrench: spec(Wrench, "#FDBA74", "#C2410C"),
  // E-commerce
  amazon: spec(AmazonGlyph, "#FDBA4D", "#D97706"),
  shopify: spec(ShoppingBag, "#86EFAC", "#3F8F1F"),
  walmart: spec(WalmartGlyph, "#7DB6FF", "#1D5FD6"),
  ebay: spec(EbayGlyph, "#FCA5A5", "#2563EB"),
  etsy: spec(EtsyGlyph, "#FDBA74", "#EA580C"),
  tiktokShop: spec(ShoppingBag, "#2DE2E6", "#FF0050"),
  healthShield: spec(ShieldPlus, "#6EE7B7", "#059669"),
  // Leads
  radar: spec(Radar, "#7DD3FC", "#0E5A8A"),
  geoPin: spec(MapPin, "#FCA5A5", "#E11D48"),
  idCard: spec(Contact, "#C4B5FD", "#5B3FD4"),
  funnel: spec(Filter, "#FDE047", "#D97706"),
  search: spec(Search, "#93C5FD", "#2563EB"),
  users: spec(Users, "#5EEAD4", "#0F766E"),
  mailCheck: spec(MailCheck, "#86EFAC", "#15803D"),
  globe: spec(Globe, "#7DD3FC", "#0369A1"),
  briefcase: spec(Briefcase, "#FDBA74", "#B45309"),
  layers: spec(Layers, "#A5B4FC", "#4F46E5"),
} as const;

export type IconKey = keyof typeof iconRegistry;
