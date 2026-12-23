import {
  Baby, Waves, Flame, Cigarette, Plug, ArrowUpDown, Refrigerator, Sparkles,
  Shirt, Wifi, Wind, AlarmSmoke, Newspaper, ParkingCircle, BellRing, Bell,
  Briefcase, Stethoscope, Accessibility, Languages, Car, Bath, Sofa,
  Wine, Droplets, Mountain, Bot, Utensils, Laptop, Link2, GlassWater,
  Thermometer, Camera, ShieldAlert, ShieldCheck, Tv, Trees, Armchair,
  Flower2, Printer, Building2, Presentation, FileText, Gamepad2, Shirt as ShirtIcon, Cross,
} from "lucide-react";

export type AmenityCategory = {
  title: string;
  highlight?: boolean;
  items: { label: string; icon: typeof Baby; note?: string }[];
};

export const amenityCategories: AmenityCategory[] = [
  {
    title: "Highlighted Amenities",
    highlight: true,
    items: [
      { label: "Babysitting", icon: Baby },
      { label: "Swimming Pool", icon: Waves },
      { label: "Bonfire", icon: Flame, note: "Paid" },
    ],
  },
  {
    title: "Basic Facilities",
    items: [
      { label: "Smoking Rooms", icon: Cigarette },
      { label: "Power Backup", icon: Plug },
      { label: "Elevator / Lift", icon: ArrowUpDown },
      { label: "Refrigerator", icon: Refrigerator },
      { label: "Housekeeping", icon: Sparkles },
      { label: "Laundry Service", icon: Shirt, note: "Paid" },
      { label: "LAN", icon: Link2 },
      { label: "Air Conditioning (Centralized)", icon: Wind },
      { label: "Smoke Detector (In Room)", icon: AlarmSmoke },
      { label: "Newspaper (English, Local)", icon: Newspaper },
      { label: "Parking", icon: ParkingCircle, note: "Free" },
      { label: "Wi-Fi", icon: Wifi, note: "Free" },
      { label: "Room Service", icon: BellRing },
    ],
  },
  {
    title: "General Services",
    items: [
      { label: "Concierge", icon: Bell },
      { label: "Luggage Assistance", icon: Briefcase },
      { label: "Doctor on Call", icon: Stethoscope },
      { label: "Facilities for Disabled", icon: Accessibility },
      { label: "Wheelchair", icon: Accessibility, note: "Free" },
      { label: "Multilingual Staff", icon: Languages },
      { label: "Pickup / Drop", icon: Car },
    ],
  },
  {
    title: "Room Amenities",
    items: [
      { label: "Bathtub", icon: Bath },
      { label: "Living Area", icon: Sofa },
      { label: "Minibar", icon: Wine },
      { label: "Air Conditioning", icon: Wind },
      { label: "Dental Kit", icon: Droplets },
      { label: "Iron / Ironing Board", icon: Shirt },
      { label: "Mini Fridge", icon: Refrigerator },
      { label: "Geyser", icon: Thermometer },
      { label: "Balcony", icon: Mountain },
      { label: "Toiletries", icon: Droplets },
      { label: "Air Purifier", icon: Bot },
      { label: "Dining Area", icon: Utensils },
      { label: "Work Desk", icon: Laptop },
      { label: "Interconnected Rooms", icon: Link2 },
      { label: "Mineral Water", icon: GlassWater, note: "Paid" },
      { label: "Sofa", icon: Sofa },
      { label: "Heater", icon: Thermometer },
    ],
  },
  { title: "Family & Kids", items: [{ label: "Babysitting", icon: Baby }] },
  {
    title: "Safety & Security",
    items: [
      { label: "CCTV", icon: Camera },
      { label: "Fire Extinguishers", icon: ShieldAlert },
      { label: "Security Guard", icon: ShieldCheck },
    ],
  },
  { title: "Media & Technology", items: [{ label: "LED TV", icon: Tv }] },
  { title: "Outdoor Activities", items: [{ label: "Bonfire", icon: Flame, note: "Paid" }] },
  {
    title: "Common Area",
    items: [
      { label: "Reception", icon: Bell },
      { label: "Balcony / Terrace", icon: Mountain },
      { label: "Outdoor Furniture", icon: Armchair },
      { label: "Garden", icon: Trees },
    ],
  },
  {
    title: "Business & Events",
    items: [
      { label: "Printer", icon: Printer },
      { label: "Business Centre", icon: Building2 },
      { label: "Conference Room", icon: Presentation },
      { label: "Banquet", icon: Flower2 },
      { label: "Fax", icon: FileText },
    ],
  },
  {
    title: "Other Facilities",
    items: [
      { label: "Kids Play Area", icon: Gamepad2 },
      { label: "Cloak Room", icon: ShirtIcon },
      { label: "Medical Centre", icon: Cross },
    ],
  },
];
