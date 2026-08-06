import type { SvgComponent } from "astro/types"
import Twitter from "@/assets/icons/twitter.svg"
import HackerOne from "@/assets/icons/hackerone.svg"
import Intigriti from "@/assets/icons/intigriti.svg"
import LinkedIn from "@/assets/icons/linkedin.svg"

export const SITE = {
  title: "S1renhead",
  description: "Welcome to my Blog where I share my raw, unfiltered non-AI slop thoughts, Bugs, and Security Research.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "",
  defaultPostImage: "",
} as const

export const NAVIGATION = [
  { href: "/blog", label: "Blog" }
]

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "https://x.com/s1renhead__", label: "Twitter", icon: Twitter },
  { href: "https://hackerone.com/sirenhead", label: "HackerOne", icon: HackerOne },
  { href: "https://app.intigriti.com/researcher/profile/s1renhead", label: "Intigriti", icon: Intigriti },
  { href: "https://www.linkedin.com/in/asfandyar-javid-144a78291/", label: "LinkedIn", icon: LinkedIn },
]
