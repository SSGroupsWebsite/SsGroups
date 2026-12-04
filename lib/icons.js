// Icons that can be chosen in the admin panel. Content stores the icon name.
import {
  Anchor, Anvil, Apple, Atom, Award, BadgeCheck, Banana, Banknote, Barcode, BatteryCharging, Bean,
  Beef, Bolt, Box, Boxes, BrickWall, Briefcase, Building2, Calendar, CalendarCheck, Candy, Car,
  Carrot, ChartColumn, ChartLine, Check, ChefHat, Cherry, CircleCheck, CircleHelp, Citrus,
  ClipboardCheck, ClipboardList, Clock, CloudRain, Coffee, Cog, Coins, Compass, Construction,
  Container, CookingPot, Cpu, CreditCard, Croissant, Cuboid, CupSoda, Cylinder, DollarSign, Drill,
  Droplet, Droplets, Drumstick, Earth, Egg, EggFried, Euro, Eye, Factory, FileCheck,
  FileCheckCorner, FileText, Fish, FishSymbol, Flag, Flame, FlaskConical, Flower2, Forklift, Fuel,
  Gem, Globe, Grape, Ham, Hammer, Handshake, HardHat, Headphones, Headset, Heart, Hop, Hourglass,
  IceCreamCone, IndianRupee, Info, Landmark, Languages, Layers, Leaf, Lightbulb, Lock, Magnet,
  Mail, Map, MapPin, MapPinned, MessageCircle, Microscope, Milk, Mountain, MountainSnow,
  Navigation, Nut, Package, PackageCheck, PackageOpen, PackageSearch, Paintbrush, Phone, Pickaxe,
  Pill, Pipette, Plane, PlaneTakeoff, Popcorn, PoundSterling, QrCode, Recycle, Refrigerator,
  Rocket, Route, Ruler, Salad, Sandwich, Scale, Scissors, ScrollText, Search, Send, Shield,
  ShieldCheck, Ship, ShipWheel, Shirt, ShoppingCart, Shovel, Shrimp, Smartphone, Snowflake, Sofa,
  Soup, Spool, Sprout, Stamp, Star, Stethoscope, Store, Sun, Syringe, Target, TestTube,
  Thermometer, ThermometerSnowflake, ThumbsUp, Timer, Tractor, TrainFront, Trash2, TreePalm, Trees,
  TrendingUp, Trophy, Truck, UserCheck, Users, Utensils, Vegan, Wallet, Warehouse, Waves, Weight,
  Wheat, Wine, Wrench, Zap,
} from "lucide-react";

export const icons = {
  Anchor, Anvil, Apple, Atom, Award, BadgeCheck, Banana, Banknote, Barcode, BatteryCharging, Bean,
  Beef, Bolt, Box, Boxes, BrickWall, Briefcase, Building2, Calendar, CalendarCheck, Candy, Car,
  Carrot, ChartColumn, ChartLine, Check, ChefHat, Cherry, CircleCheck, CircleHelp, Citrus,
  ClipboardCheck, ClipboardList, Clock, CloudRain, Coffee, Cog, Coins, Compass, Construction,
  Container, CookingPot, Cpu, CreditCard, Croissant, Cuboid, CupSoda, Cylinder, DollarSign, Drill,
  Droplet, Droplets, Drumstick, Earth, Egg, EggFried, Euro, Eye, Factory, FileCheck,
  FileCheckCorner, FileText, Fish, FishSymbol, Flag, Flame, FlaskConical, Flower2, Forklift, Fuel,
  Gem, Globe, Grape, Ham, Hammer, Handshake, HardHat, Headphones, Headset, Heart, Hop, Hourglass,
  IceCreamCone, IndianRupee, Info, Landmark, Languages, Layers, Leaf, Lightbulb, Lock, Magnet,
  Mail, Map, MapPin, MapPinned, MessageCircle, Microscope, Milk, Mountain, MountainSnow,
  Navigation, Nut, Package, PackageCheck, PackageOpen, PackageSearch, Paintbrush, Phone, Pickaxe,
  Pill, Pipette, Plane, PlaneTakeoff, Popcorn, PoundSterling, QrCode, Recycle, Refrigerator,
  Rocket, Route, Ruler, Salad, Sandwich, Scale, Scissors, ScrollText, Search, Send, Shield,
  ShieldCheck, Ship, ShipWheel, Shirt, ShoppingCart, Shovel, Shrimp, Smartphone, Snowflake, Sofa,
  Soup, Spool, Sprout, Stamp, Star, Stethoscope, Store, Sun, Syringe, Target, TestTube,
  Thermometer, ThermometerSnowflake, ThumbsUp, Timer, Tractor, TrainFront, Trash2, TreePalm, Trees,
  TrendingUp, Trophy, Truck, UserCheck, Users, Utensils, Vegan, Wallet, Warehouse, Waves, Weight,
  Wheat, Wine, Wrench, Zap,
};

export const iconNames = Object.keys(icons);

/** Headings of the icon picker. */
export const iconGroups = [
  ["Frozen and animal food", "Beef Drumstick Ham Fish FishSymbol Shrimp Egg EggFried Milk Snowflake ThermometerSnowflake Thermometer Refrigerator IceCreamCone"],
  ["Fruit, vegetables and grocery", "Apple Banana Cherry Citrus Grape Carrot Salad Vegan Nut Bean Popcorn Croissant Sandwich Soup Candy Coffee CupSoda Wine Utensils ChefHat CookingPot"],
  ["Farming", "Wheat Sprout Leaf Flower2 Trees TreePalm Tractor Sun CloudRain Shovel Hop"],
  ["Minerals, metals and industry", "Mountain MountainSnow Pickaxe Gem Cuboid Cylinder BrickWall Anvil Magnet Hammer Wrench Drill Bolt Cog Construction HardHat Factory Flame Fuel Droplet Droplets FlaskConical TestTube Pipette Atom Zap BatteryCharging"],
  ["Recycling and other goods", "Recycle Trash2 Shirt Spool Scissors Sofa Pill Syringe Stethoscope Car Cpu Smartphone Lightbulb Paintbrush"],
  ["Shipping and logistics", "Ship ShipWheel Anchor Container Plane PlaneTakeoff Truck TrainFront Forklift Warehouse Package PackageCheck PackageOpen PackageSearch Box Boxes Barcode QrCode Weight Scale Ruler Route Map MapPin MapPinned Navigation Compass Waves Globe Earth"],
  ["Trade, documents and quality", "Handshake Briefcase Banknote Coins Wallet CreditCard Landmark IndianRupee DollarSign Euro PoundSterling ChartLine ChartColumn TrendingUp Target FileText FileCheck FileCheckCorner ClipboardCheck ClipboardList ScrollText Stamp Check CircleCheck BadgeCheck Award Trophy Shield ShieldCheck Lock Search Microscope Eye"],
  ["Company and contact", "Building2 Store ShoppingCart Users UserCheck Headset Headphones MessageCircle Send Phone Mail Languages Flag Info CircleHelp Clock Timer Hourglass Calendar CalendarCheck ThumbsUp Heart Star Rocket Layers"],
].map(([label, names]) => [label, names.split(" ")]);

export function Icon({ name, ...props }) {
  const Cmp = icons[name] || Package;
  return <Cmp aria-hidden="true" {...props} />;
}
