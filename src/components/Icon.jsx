import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaDiscord,
  FaXTwitter,
  FaWhatsapp,
  FaMedium,
} from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiArrowDown,
  FiMail,
  FiMapPin,
  FiDownload,
  FiSun,
  FiMoon,
  FiX,
  FiCheck,
  FiAward,
  FiBookOpen,
  FiCpu,
  FiCode,
  FiServer,
  FiUsers,
  FiCopy,
  FiExternalLink,
  FiClock,
  FiZoomIn,
  FiZoomOut,
  FiRefreshCw,
} from "react-icons/fi";
import { LuGraduationCap, LuFlaskConical, LuBadgeCheck } from "react-icons/lu";

const map = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  discord: FaDiscord,
  x: FaXTwitter,
  whatsapp: FaWhatsapp,
  medium: FaMedium,
  leetcode: SiLeetcode,
  arrow: FiArrowUpRight,
  right: FiArrowRight,
  down: FiArrowDown,
  mail: FiMail,
  location: FiMapPin,
  download: FiDownload,
  sun: FiSun,
  moon: FiMoon,
  close: FiX,
  check: FiCheck,
  award: FiAward,
  book: FiBookOpen,
  cpu: FiCpu,
  code: FiCode,
  server: FiServer,
  users: FiUsers,
  copy: FiCopy,
  external: FiExternalLink,
  clock: FiClock,
  zoomIn: FiZoomIn,
  zoomOut: FiZoomOut,
  flip: FiRefreshCw,
  school: LuGraduationCap,
  research: LuFlaskConical,
  badge: LuBadgeCheck,
};

export default function Icon({ name, ...props }) {
  const Comp = map[name];
  return Comp ? <Comp aria-hidden="true" {...props} /> : null;
}
