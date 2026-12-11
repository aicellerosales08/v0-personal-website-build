'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Pacifico } from 'next/font/google'
import {
  Menu,
  X,
  ExternalLink,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Download,
  Award,
  Heart,
  Sparkles,
  Star,
  Sparkle,
  Github,
  Check,
  Briefcase,
  GitBranch,
  Triangle,
  Bot,
  Gem,
  Search,
  Database,
  Wind,
  Globe,
  MonitorSmartphone,
  Wrench,
  Layers,
  FileText,
  Zap,
  Bug,
  LayoutGrid,
  TrendingUp,
  Layout,
  Users,
  PenTool,
  Workflow,
  Component,
  Smartphone,
  Monitor,
  ThumbsUp,
  Image as ImageIcon,
  Palette,
  Paintbrush,
  LayoutTemplate,
  Crop,
  Share2,
  Cpu,
  Wand2,
  BookOpen,
  PenLine,
  MessageSquare,
  Plug,
  Accessibility,
  Terminal,
  Shield,
  Network,
  Package,
  Lightbulb,
  Code2,
  GraduationCap,
  MessageCircle,
  Send,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  Sun,
  Moon,
  ArrowRight,
  Music,
  VolumeX,
} from 'lucide-react'

const pacifico = Pacifico({ weight: '400', subsets: ['latin'] })

// ================= VIDEO HELPERS =================
// Supported sources:
//   'youtube' → any YouTube link (watch?v=, youtu.be/, /shorts/)
//   'vimeo'   → any Vimeo link
//   'drive'   → Google Drive share link (set sharing to "Anyone with the link")
//   'file'    → a video file inside your /public folder, e.g. '/videos/reel1.mp4'
type VideoItem = {
  title: string
  description?: string
  tags?: string[]
  source: 'youtube' | 'vimeo' | 'drive' | 'file'
  url: string
  thumbnail?: string // optional cover image (YouTube makes one automatically)
  orientation?: 'landscape' | 'portrait' // 'portrait' for Reels / TikTok / Shorts
  category?: string // groups videos in the side list, e.g. 'Product Promo', 'Social Media Reels'
  duration?: string // optional label on the card, e.g. '0:45'
}

// ================= PROJECT GROUPS =================
// The sub-tabs inside the Projects tab
type ProjectGroup = 'Advance' | 'Academic' | 'Trial'

function getYouTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}

function getVideoEmbedUrl(video: VideoItem) {
  if (video.source === 'youtube') {
    const id = getYouTubeId(video.url)
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : video.url
  }
  if (video.source === 'vimeo') {
    const m = video.url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
    return m ? `https://player.vimeo.com/video/${m[1]}?autoplay=1` : video.url
  }
  if (video.source === 'drive') {
    const m = video.url.match(/\/d\/([A-Za-z0-9_-]+)/) || video.url.match(/[?&]id=([A-Za-z0-9_-]+)/)
    return m ? `https://drive.google.com/file/d/${m[1]}/preview` : video.url
  }
  return video.url
}

function getVideoThumbnail(video: VideoItem) {
  if (video.thumbnail) return video.thumbnail
  if (video.source === 'youtube') {
    const id = getYouTubeId(video.url)
    if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`
  }
  return null
}

// ================= VIDEO CARD =================
// Vertical videos get a 9:16 card, horizontal ones a 16:9 card.
// Local video files play a silent preview when you hover over them.
function VideoCard({ video, index, onPlay }: { video: VideoItem; index: number; onPlay: () => void }) {
  const previewRef = useRef<HTMLVideoElement>(null)
  const thumb = getVideoThumbnail(video)
  const isPortrait = video.orientation === 'portrait'
  const canPreview = video.source === 'file'

  const startPreview = () => {
    previewRef.current?.play().catch(() => {})
  }
  const stopPreview = () => {
    const v = previewRef.current
    if (!v) return
    v.pause()
    if (thumb) v.currentTime = 0
  }

  return (
    <article className="work-card group min-w-0" style={{ animationDelay: `${Math.min(index, 12) * 80}ms` }}>
      <button
        type="button"
        onClick={onPlay}
        onMouseEnter={canPreview ? startPreview : undefined}
        onMouseLeave={canPreview ? stopPreview : undefined}
        aria-label={`Play ${video.title}`}
        className={`block w-full relative ${isPortrait ? 'aspect-[9/16]' : 'aspect-video'} rounded-2xl overflow-hidden bg-[#111] shadow-sm transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_50px_-20px_rgba(200,49,111,.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8316f]/40`}
      >
        {thumb && (
          // Plain <img> so remote thumbnails (YouTube) work without extra Next.js config
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        )}

        {canPreview && (
          <video
            ref={previewRef}
            src={thumb ? video.url : `${video.url}#t=0.5`}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              thumb ? 'opacity-0 group-hover:opacity-100' : ''
            }`}
          />
        )}

        {!thumb && !canPreview && (
          <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#c8316f]/40 to-[#111]">
            <Film size={36} className="text-white/60" />
          </span>
        )}

        {/* dark fade at the bottom so the labels stay readable */}
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

        {/* center play button */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/90 text-[#c8316f] grid place-items-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#c8316f] group-hover:text-white"
        >
          <Play size={20} fill="currentColor" className="ml-0.5" />
        </span>

        {video.category && (
          <span className="absolute top-3 left-3 max-w-[calc(100%-24px)] truncate rounded-full bg-black/55 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
            {video.category}
          </span>
        )}
        {video.duration && (
          <span className="absolute bottom-3 right-3 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white">
            {video.duration}
          </span>
        )}
      </button>

      <h3 className="mt-4 text-base md:text-lg font-bold text-gray-900 leading-snug group-hover:text-[#c8316f] transition-colors">
        {video.title}
      </h3>
      {video.description && (
        <p className="mt-1 text-sm text-gray-600 leading-relaxed line-clamp-2">{video.description}</p>
      )}
      {video.tags && video.tags.length > 0 && (
        <p className="mt-2 text-xs text-gray-400">{video.tags.join(' · ')}</p>
      )}
    </article>
  )
}

// ================= SCROLL REVEAL HOOK =================
type RevealDirection = 'up' | 'left' | 'right' | 'fade'

function useScrollReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

const directionClass: Record<RevealDirection, string> = {
  up: 'animate-slide-in-up',
  left: 'animate-slide-in-left',
  right: 'animate-slide-in-right',
  fade: 'animate-fade-in',
}

function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  direction = 'up',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section'
  direction?: RevealDirection
  delay?: number
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()
  const Comp = Tag as any
  return (
    <Comp
      ref={ref}
      style={isVisible ? { animationDelay: `${delay}ms` } : undefined}
      className={`${isVisible ? directionClass[direction] : 'opacity-0'} ${className}`}
    >
      {children}
    </Comp>
  )
}

function CountUp({ end, suffix = '', duration = 1200 }: { end: number; suffix?: string; duration?: number }) {
  const { ref, isVisible } = useScrollReveal<HTMLSpanElement>(0.5)
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    let start: number | null = null
    let frameId: number

    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * end))
      if (progress < 1) frameId = requestAnimationFrame(step)
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [isVisible, end, duration])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

// ================= DURATION HELPER =================
// Auto-computes months for a "Present" role (LinkedIn-style, inclusive),
// so it never goes stale like a hardcoded "2 mos".
function monthsSince(year: number, monthIndex: number) {
  const now = new Date()
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() - monthIndex) + 1
  const safe = Math.max(1, months)
  if (safe < 12) return `${safe} ${safe === 1 ? 'mo' : 'mos'}`
  const yrs = Math.floor(safe / 12)
  const rem = safe % 12
  return `${yrs} ${yrs === 1 ? 'yr' : 'yrs'}${rem ? ` ${rem} ${rem === 1 ? 'mo' : 'mos'}` : ''}`
}

const categoryIcons: Record<string, any> = {
  'Development': Code2,
  'Web Design & Development': Globe,
  'UI/UX Design': Layout,
  'Graphic & Visual Design': Palette,
  'AI Tools & Workflows': Bot,
  'Technical & IT': Shield,
  'Tools & Workflow': Wrench,
}

// ================= SKILLS SECTION (compact + tabbed) =================
// One category at a time + small skill chips, so the section stays short.
// Color: solid brand pink #c8316f (same as the About section), no gradients.
type SkillItem = { name: string; level: string; icon?: string; lucideIcon?: any }
type SkillGroupData = { category: string; accent: string; skills: SkillItem[] }

// Percent → simple label + number of bars
function skillTier(levelNum: number) {
  if (levelNum >= 90) return { label: 'Expert', bars: 4 }
  if (levelNum >= 75) return { label: 'Advanced', bars: 3 }
  if (levelNum >= 60) return { label: 'Proficient', bars: 2 }
  return { label: 'Familiar', bars: 1 }
}

function SkillsSection({ groups, isDark }: { groups: SkillGroupData[]; isDark: boolean }) {
  const [activeCategory, setActiveCategory] = useState(groups[0]?.category ?? '')
  const { ref: panelRef, isVisible } = useScrollReveal<HTMLDivElement>(0.15)
  const current = groups.find((g) => g.category === activeCategory) ?? groups[0]
  const sortedSkills = [...current.skills].sort(
    (a, b) => (parseInt(b.level, 10) || 0) - (parseInt(a.level, 10) || 0)
  )
  const totalSkills = groups.reduce((sum, g) => sum + g.skills.length, 0)
  const CurrentIcon = categoryIcons[current.category] ?? Sparkle

  return (
    <section
      id="skills"
      className={`dm py-20 md:py-28 relative overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#141414]' : 'bg-[#fbf8f7]'
      }`}
    >
      {/* soft pink blobs (same feel as About) */}
      <div
        aria-hidden="true"
        className="ab-blob absolute -left-24 top-24 w-80 h-80 rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,49,111,.30), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="ab-blob absolute -right-20 bottom-10 w-80 h-80 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,49,111,.25), transparent 70%)', animationDelay: '-5s' }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* ---------- Header ---------- */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end mb-10 md:mb-14">
          <Reveal direction="left" className="md:col-span-7">
            <p className="text-sm md:text-base font-semibold tracking-wide mb-6 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#c8316f]" />
              <span>
                <span className="text-[#c8316f] font-bold">03 /</span>{' '}
                <span className="text-gray-900">SKILLS</span>
              </span>
            </p>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[0.92] text-gray-900">
              Skills
              <br />
              <span className="text-[#c8316f]">&amp; tools.</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={150} className="md:col-span-5">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
              <span className="font-bold text-[#c8316f]">
                <CountUp end={totalSkills} duration={1200} />
              </span>{' '}
              skills across {groups.length} areas, from code and design to AI workflows. Pick an area to
              see what I work with.
            </p>
          </Reveal>
        </div>

        <div ref={panelRef} className={`sk ${isVisible ? 'sk-in' : ''} grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12`}>
          {/* ---------- Category list ---------- */}
          <nav aria-label="Skill categories" className="lg:col-span-4 min-w-0">
            <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 lg:sticky lg:top-28">
              {groups.map((group, gi) => {
                const isActive = group.category === current.category
                const Icon = categoryIcons[group.category] ?? Sparkle
                return (
                  <li key={group.category} className="sk-cat shrink-0" style={{ animationDelay: `${gi * 70}ms` }}>
                    <button
                      type="button"
                      onClick={() => setActiveCategory(group.category)}
                      aria-pressed={isActive}
                      className={`group/cat relative w-full flex items-center gap-3 whitespace-nowrap text-left pl-5 pr-4 py-2.5 rounded-xl overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/50 ${
                        isActive
                          ? 'bg-[#c8316f]/10 text-[#c8316f] font-semibold lg:translate-x-1.5'
                          : 'text-gray-600 hover:text-[#c8316f] hover:bg-[#c8316f]/5 lg:hover:translate-x-1'
                      }`}
                    >
                      {/* sliding indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#c8316f] origin-center transition-transform duration-300 ${
                          isActive ? 'scale-y-100' : 'scale-y-0 group-hover/cat:scale-y-50'
                        }`}
                      />
                      <Icon
                        size={16}
                        className={`shrink-0 transition-transform duration-300 ${isActive ? 'rotate-0 scale-110' : 'group-hover/cat:-rotate-12'}`}
                      />
                      <span className="flex-1">{group.category}</span>
                      <span
                        className={`text-xs tabular-nums min-w-[1.75rem] text-center rounded-full px-1.5 py-0.5 transition-colors duration-300 ${
                          isActive ? 'bg-[#c8316f] text-white' : 'text-gray-400'
                        }`}
                      >
                        {group.skills.length}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* ---------- Skills in the selected category ---------- */}
          <div key={current.category} className="lg:col-span-8 min-w-0">
            <div className="sk-head flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="sk-icon w-11 h-11 rounded-xl bg-[#c8316f] text-white grid place-items-center shadow-[0_10px_25px_-10px_rgba(200,49,111,.7)]">
                  <CurrentIcon size={20} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{current.category}</h3>
                  <p className="text-xs text-gray-500">{current.skills.length} skills · strongest first</p>
                </div>
              </div>

              {/* Legend */}
              <div className="hidden sm:flex items-center gap-4 text-[11px] text-gray-500">
                {[90, 75, 60, 0].map((lvl) => {
                  const t = skillTier(lvl)
                  return (
                    <span key={lvl} className="inline-flex items-center gap-1.5">
                      <span className="flex gap-0.5">
                        {[0, 1, 2, 3].map((d) => (
                          <span
                            key={d}
                            className={`h-1 w-2 rounded-full ${d < t.bars ? 'bg-[#c8316f]' : 'bg-[#c8316f]/15'}`}
                          />
                        ))}
                      </span>
                      {t.label}
                    </span>
                  )
                })}
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {sortedSkills.map((skill, i) => {
                const LucideIcon = skill.lucideIcon
                const levelNum = parseInt(skill.level, 10) || 0
                const tier = skillTier(levelNum)
                const delay = Math.min(i, 14) * 55
                return (
                  <li
                    key={skill.name}
                    title={`${skill.name} · ${skill.level}`}
                    className="sk-chip"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    <div className="group relative h-full flex items-center gap-3 bg-white rounded-xl border border-gray-100 px-3.5 py-3 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#c8316f]/40 hover:shadow-[0_14px_30px_-14px_rgba(200,49,111,.45)]">
                      {/* shine sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-[#c8316f]/10 to-transparent skew-x-[-20deg] -translate-x-full group-hover:translate-x-[450%] transition-transform duration-700 ease-out"
                      />

                      <span className="relative w-9 h-9 shrink-0 rounded-lg bg-[#c8316f]/10 text-[#c8316f] grid place-items-center transition-all duration-300 group-hover:bg-[#c8316f] group-hover:text-white group-hover:scale-110 group-hover:-rotate-6">
                        {LucideIcon ? (
                          <LucideIcon size={17} />
                        ) : (
                          <Image
                            src={skill.icon as string}
                            alt=""
                            width={20}
                            height={20}
                            className="object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                            }}
                          />
                        )}
                      </span>

                      <span className="relative min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-gray-900 truncate transition-colors duration-200 group-hover:text-[#c8316f]">
                          {skill.name}
                        </span>
                        <span className="mt-1.5 flex items-center gap-2">
                          <span className="flex gap-1" aria-hidden="true">
                            {[0, 1, 2, 3].map((d) => (
                              <span key={d} className="h-1.5 w-4 rounded-full bg-[#c8316f]/15 overflow-hidden">
                                {d < tier.bars && (
                                  <span
                                    className="sk-bar block h-full w-full rounded-full bg-[#c8316f]"
                                    style={{ animationDelay: `${delay + 250 + d * 110}ms` }}
                                  />
                                )}
                              </span>
                            ))}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 transition-colors duration-200 group-hover:text-[#c8316f]">
                            {tier.label}
                          </span>
                        </span>
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

// ================= CHAT WIDGET ================= //
type ChatAction = { label: string; href: string }
type ChatMessage = { id: number; sender: 'bot' | 'user'; text: string; action?: ChatAction }

const chatKnowledgeBase: Array<{ keywords: string[]; reply: string; action?: ChatAction }> = [
  {
    keywords: ['hello', 'hi', 'hey', 'kumusta', 'kamusta'],
    reply: "Hi there! 👋 I'm Aicelle's little assistant. Ask me about her skills, experience, projects, or how to get in touch!",
  },
  {
    keywords: ['video', 'editing', 'reel', 'edit'],
    reply: "Aicelle also does video editing — reels, ads, and short-form content! 🎬 Head to the 'Work' section and open the Videos tab.",
    action: { label: 'View Videos', href: '#work' },
  },
  {
    keywords: ['skill', 'stack', 'tech', 'technology', 'language', 'tool'],
    reply: "Aicelle works across Development (HTML, CSS, JS, React, Next.js), UI/UX Design (Figma, Adobe XD), Graphic Design (Canva, Photoshop, Illustrator), and she's also big on AI-assisted workflows (ChatGPT, Claude, Gemini). Check out the 'Skills & Tools' section above for the full breakdown! ✨",
    action: { label: 'View Skills & Tools', href: '#skills' },
  },
  {
    keywords: ['experience', 'work', 'job', 'career', 'company'],
    reply: "She's currently a Web Designer & Developer at Malama Co., and has previously worked with Outlier, Torres Technology Center Corp., and CrowdGen Pro — with 4+ roles across web dev, UI/UX, and AI data annotation. Scroll to the Experience timeline for the full story! 💼",
    action: { label: 'View Experience', href: '#experience' },
  },
  {
    keywords: ['project', 'portfolio', 'work sample', 'built', 'made'],
    reply: "Aicelle has 20+ projects done — web apps, mobile app designs, and system designs! They're grouped into Advanced, Academic, and Trial work. Some highlights include Onlook (her thesis project), a Bank System, and a Travel Mobile App. Check the 'Work' section for live sites and Figma files! 🚀",
    action: { label: 'View Work', href: '#work' },
  },
  {
    keywords: ['design', 'creative', 'graphic', 'ad', 'branding', 'logo'],
    reply: "She's also done tons of creative work — ad creatives, social media designs, logos, and product visuals. Head to the 'Work' section, switch to the Designs tab, and click a folder to browse! 🎨",
    action: { label: 'Browse Designs', href: '#work' },
  },
  {
    keywords: ['certificate', 'certification', 'cert', 'education', 'study', 'school'],
    reply: "Aicelle holds certifications in Introduction to Cybersecurity, Operating Systems Basics, and Linux Essentials (Cisco Networking Academy), plus an IT Specialist – Cybersecurity certification from Pearson. Check the Certifications section! 🎓",
    action: { label: 'View Certifications', href: '#certificates' },
  },
  {
    keywords: ['contact', 'email', 'hire', 'reach', 'connect', 'touch', 'collab', 'collaborate'],
    reply: "You can reach her at aicellerosales08@gmail.com, or hit the 'Get In Touch' button below! She's always open to web dev, UI/UX, and collaborative projects. 💌",
    action: { label: 'Get In Touch', href: 'mailto:aicellerosales08@gmail.com?subject=Project%20Inquiry%20-%20UI/UX%20%26%20Frontend&body=Hi%20Aicelle,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20with%20you.' },
  },
  {
    keywords: ['social', 'instagram', 'tiktok', 'facebook', 'linkedin', 'github', 'discord'],
    reply: "She's on Instagram, Facebook, TikTok, LinkedIn, GitHub, and Discord — you'll find all the links in the hero section up top or the footer below! 🔗",
    action: { label: 'View Socials', href: '#home' },
  },
  {
    keywords: ['location', 'based', 'where', 'live', 'philippines', 'country'],
    reply: "Aicelle is based in the Philippines and open to remote work! 🇵🇭",
  },
  {
    keywords: ['who', 'about', 'aicelle', 'introduce'],
    reply: "Aicelle Rosales is a Web Designer, Frontend Developer, and UI/UX Designer who loves turning ideas into clean, functional, and delightful digital experiences! Check out the About section for more. 💜",
    action: { label: 'View About', href: '#about' },
  },
  {
    keywords: ['cv', 'resume', 'download'],
    reply: "You can download her CV right from the hero section — look for the 'Download CV' button near the top of the page! 📄",
    action: { label: 'Download CV', href: '/rosales_aicelle_resume.pdf' },
  },
  {
    keywords: ['thank', 'thanks', 'salamat'],
    reply: "You're so welcome! 🌸 Feel free to ask me anything else, or reach out to Aicelle directly!",
  },
]

const chatFallbackReplies = [
  "Hmm, I'm not totally sure about that one — but you can ask about her skills, experience, projects, or how to contact her! 🌷",
  "Good question! I might not have the exact answer, but Aicelle would love to chat directly — try the 'Get In Touch' button! 💕",
]

function getBotReply(userText: string): { text: string; action?: ChatAction } {
  const lower = userText.toLowerCase()
  for (const entry of chatKnowledgeBase) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return { text: entry.reply, action: entry.action }
    }
  }
  return { text: chatFallbackReplies[Math.floor(Math.random() * chatFallbackReplies.length)] }
}

const chatQuickReplies = [
  'What are your skills?',
  'Tell me about your experience',
  'How can I contact you?',
  'Show me your projects',
]

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false)
  const [showTeaser, setShowTeaser] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      sender: 'bot',
      text: "Hiii! 💕 I'm Aicelle's assistant. Ask me anything about her skills, experience, or projects!",
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setShowTeaser(true), 2500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, { id: prev.length, sender: 'user', text: trimmed }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const reply = getBotReply(trimmed)
      setMessages((prev) => [...prev, { id: prev.length, sender: 'bot', text: reply.text, action: reply.action }])
      setIsTyping(false)
    }, 700 + Math.random() * 500)
  }

  const handleActionClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.getElementById(href.slice(1))
      el?.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    } else if (href.startsWith('mailto:')) {
      window.location.href = href
    } else {
      window.open(href, '_blank', 'noopener,noreferrer')
    }
  }

  const handleToggle = () => {
    setIsOpen((prev) => !prev)
    setHasOpenedOnce(true)
    setShowTeaser(false)
  }

  return (
    <div className="dm fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {isOpen && (
        <div className="w-[92vw] max-w-sm h-[70vh] max-h-[520px] bg-white rounded-3xl shadow-2xl border border-[#c8316f]/25 flex flex-col overflow-hidden animate-slide-in-up">
          <div className="relative bg-[#c8316f] px-5 py-4 flex items-center justify-between overflow-hidden">
            <Sparkle size={14} fill="currentColor" className="absolute top-2 right-16 text-white/30 animate-float" />
            <Sparkle size={10} fill="currentColor" className="absolute bottom-2 right-24 text-white/20 animate-float" style={{ animationDelay: '1s' }} />

            <div className="flex items-center gap-3 relative">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">Aicelle's Assistant</p>
                <p className="text-white/80 text-[11px] flex items-center gap-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
                  </span>
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={handleToggle}
              className="text-white/80 hover:text-white hover:rotate-90 transition-all duration-300 p-1"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#c8316f]/5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col animate-fade-in ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#c8316f] text-white rounded-br-md'
                      : 'bg-white text-gray-700 border border-gray-100 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.action && (
                  <button
                    onClick={() => handleActionClick(msg.action!.href)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#c8316f] px-3.5 py-2 rounded-full shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200 animate-slide-in-up"
                  >
                    {msg.action.label}
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8316f]/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8316f]/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8316f]/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {chatQuickReplies.map((q, i) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  style={{ animationDelay: `${i * 80}ms` }}
                  className="text-[11px] font-semibold text-[#c8316f] bg-[#c8316f]/10 hover:bg-[#c8316f]/15 hover:scale-105 active:scale-95 px-3 py-1.5 rounded-full transition-all duration-200 animate-fade-in"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="border-t border-gray-100 p-3 flex items-center gap-2 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something about Aicelle..."
              className="flex-1 text-sm px-4 py-2.5 rounded-full bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#c8316f]/40 transition-all duration-200"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-10 h-10 shrink-0 rounded-full bg-[#c8316f] text-white flex items-center justify-center hover:scale-110 active:scale-90 disabled:opacity-40 disabled:hover:scale-100 transition-all duration-200"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {showTeaser && !isOpen && !hasOpenedOnce && (
        <div className="mr-1 mb-1 bg-white rounded-2xl rounded-br-sm shadow-lg border border-[#c8316f]/25 px-4 py-2.5 max-w-[220px] animate-slide-in-up relative">
          <button
            onClick={() => setShowTeaser(false)}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
            aria-label="Dismiss"
          >
            <X size={10} className="text-gray-600" />
          </button>
          <p className="text-xs text-gray-700 font-medium">
            💬 Got questions about me? Ask my assistant!
          </p>
        </div>
      )}

      <button
        onClick={handleToggle}
        className="relative w-16 h-16 rounded-full bg-[#c8316f] shadow-xl flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-300 group"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {!isOpen && <span className="absolute inset-0 rounded-full bg-[#c8316f]/50 blur-md animate-glow" />}

        <span className="relative">
          {isOpen ? (
            <X size={24} className="animate-fade-in" />
          ) : (
            <MessageCircle size={24} className="group-hover:rotate-12 transition-transform duration-300" />
          )}
        </span>

        {!isOpen && !hasOpenedOnce && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8316f]/50 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#c8316f] items-center justify-center text-[9px] font-bold">1</span>
          </span>
        )}
      </button>
    </div>
  )
}

// ================= WELCOME GATE + BACKGROUND MUSIC =================
// 1. Song file is in /public (public/redbone-gloopy.mp3)
// 2. Change BG_MUSIC_SRC below if you use a different file name.
const BG_MUSIC_SRC = '/redbone-gloopy.mp3'
const BG_MUSIC_VOLUME = 0.35 // 0 = silent, 1 = full volume

function WelcomeGate() {
  const [stage, setStage] = useState<'open' | 'closing' | 'closed'>('open')
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const fadeFrame = useRef<number | null>(null)

  // Lock page scroll while the welcome popup is showing
  useEffect(() => {
    if (stage === 'closed') {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [stage])

  // Smoothly fade the music volume
  const fadeVolume = (target: number, duration = 1200, onDone?: () => void) => {
    const audio = audioRef.current
    if (!audio) return
    if (fadeFrame.current) cancelAnimationFrame(fadeFrame.current)
    const from = audio.volume
    let start: number | null = null
    const step = (t: number) => {
      if (start === null) start = t
      const p = Math.min((t - start) / duration, 1)
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * p))
      if (p < 1) fadeFrame.current = requestAnimationFrame(step)
      else onDone?.()
    }
    fadeFrame.current = requestAnimationFrame(step)
  }

  const playMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0
    audio
      .play()
      .then(() => {
        setIsPlaying(true)
        fadeVolume(BG_MUSIC_VOLUME, 1800)
      })
      .catch(() => setIsPlaying(false)) // file missing or blocked — site still works
  }

  const pauseMusic = () => {
    fadeVolume(0, 500, () => audioRef.current?.pause())
    setIsPlaying(false)
  }

  const handleEnter = () => {
    if (stage !== 'open') return
    playMusic()
    window.scrollTo({ top: 0 })
    setStage('closing')
    setTimeout(() => setStage('closed'), 750)
  }

  // Press Enter to go in, too
  useEffect(() => {
    if (stage !== 'open') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') handleEnter()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage])

  return (
    <>
      <audio ref={audioRef} src={BG_MUSIC_SRC} loop preload="auto" />

      <style>{`
        @keyframes gate-bg-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes gate-card-in { from { opacity: 0; transform: translateY(24px) scale(.96); filter: blur(6px); } to { opacity: 1; transform: none; filter: blur(0); } }
        @keyframes gate-item-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes gate-out { to { opacity: 0; transform: scale(1.04); filter: blur(8px); } }
        @keyframes gate-bg-out { to { opacity: 0; backdrop-filter: blur(0); } }
        @keyframes gate-shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(320%) skewX(-20deg); } }
        @keyframes gate-ring { 0% { box-shadow: 0 0 0 0 rgba(200,49,111,.35); } 70% { box-shadow: 0 0 0 14px rgba(200,49,111,0); } 100% { box-shadow: 0 0 0 0 rgba(200,49,111,0); } }
        @keyframes eq { 0%,100% { transform: scaleY(.35); } 50% { transform: scaleY(1); } }
        .gate-bg { animation: gate-bg-in .6s ease both; }
        .gate-bg.closing { animation: gate-bg-out .75s ease forwards; }
        .gate-card { animation: gate-card-in .9s cubic-bezier(.2,.7,.2,1) .15s both; }
        .gate-card.closing { animation: gate-out .6s cubic-bezier(.4,0,.2,1) forwards; }
        .gate-item { animation: gate-item-in .8s cubic-bezier(.2,.7,.2,1) both; }
        .gate-btn:hover .gate-btn-shine { animation: gate-shine .9s ease; }
        .gate-btn { animation: gate-ring 2.4s ease-out 1.6s infinite; }
        .eq-bar { transform-origin: bottom; animation: eq .9s ease-in-out infinite; }
      `}</style>

      {/* ---------- WELCOME POPUP ---------- */}
      {stage !== 'closed' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
          className={`gate-bg ${stage === 'closing' ? 'closing' : ''} fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/45 backdrop-blur-[6px]`}
        >
          <div
            className={`gate-card ${stage === 'closing' ? 'closing' : ''} relative w-full max-w-[640px] overflow-hidden rounded-[28px] border border-white/10 bg-[#151515]/90 px-7 sm:px-14 py-12 sm:py-14 text-center text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)]`}
          >
            {/* soft glow + faint grid inside the card */}
            <div
              aria-hidden="true"
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[420px] h-[260px] rounded-full blur-3xl opacity-40"
              style={{ background: 'radial-gradient(circle, rgba(200,49,111,.55), rgba(200,49,111,.25) 55%, transparent 75%)' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.35] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
                maskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
              }}
            />
            <Sparkle aria-hidden="true" size={14} fill="currentColor" strokeWidth={0} className="absolute top-7 left-8 text-[#c8316f]/70 animate-float" />
            <Sparkle aria-hidden="true" size={10} fill="currentColor" strokeWidth={0} className="absolute bottom-10 right-10 text-[#c8316f]/70 animate-float" style={{ animationDelay: '1s' }} />

            <div className="relative">
              {/* Logo */}
              <p className={`gate-item ${pacifico.className} text-3xl sm:text-[34px] leading-none`} style={{ animationDelay: '.35s' }}>
                Aicelle
              </p>
              <p
                className="gate-item mt-3 flex items-center justify-center gap-3 text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-white/60"
                style={{ animationDelay: '.45s' }}
              >
                <span>AICELLE ROSALES</span>
                <span className="w-px h-3 bg-white/30" />
                <span>WEB DESIGNER &amp; DEVELOPER</span>
              </p>

              {/* Headline */}
              <h2 id="gate-title" className="mt-9 font-extrabold tracking-tight leading-[1.05] text-[38px] sm:text-[52px]">
                <span className="gate-item block" style={{ animationDelay: '.6s' }}>
                  A little creativity.
                </span>
                <span className="gate-item block text-[#bdbdbd]" style={{ animationDelay: '.75s' }}>
                  A lot of <span className="text-[#c8316f]">purpose.</span>
                </span>
              </h2>

              <p className="gate-item mt-6 text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-sm mx-auto" style={{ animationDelay: '.9s' }}>
                Welcome to my space for design, development, and everything creative.
              </p>

              {/* Enter button */}
              <div className="gate-item mt-10" style={{ animationDelay: '1.05s' }}>
                <button
                  type="button"
                  onClick={handleEnter}
                  autoFocus
                  className="gate-btn group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/35 px-12 sm:px-20 py-4 text-sm sm:text-[15px] font-medium text-white transition-all duration-300 hover:bg-white hover:text-gray-900 hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] active:scale-[0.97]"
                >
                  <span aria-hidden="true" className="gate-btn-shine absolute inset-y-0 left-0 w-1/3 bg-white/25 -translate-x-[120%] skew-x-[-20deg]" />
                  <span className="relative">Explore My Portfolio</span>
                  <ArrowRight size={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-white/45">
                  <Music size={12} /> Best experienced with sound on
                </p>
              </div>

              <p className="gate-item mt-9 text-[9px] font-semibold tracking-[0.25em] text-white/35" style={{ animationDelay: '1.2s' }}>
                DESIGNED WITH INTENTION. BUILT WITH CARE.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---------- MUSIC TOGGLE (after entering) ---------- */}
      {stage === 'closed' && (
        <button
          type="button"
          onClick={isPlaying ? pauseMusic : playMusic}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="fixed bottom-6 left-6 z-[60] h-12 pl-4 pr-5 rounded-full bg-[#1c1c1c]/90 backdrop-blur-md border border-white/10 text-white shadow-xl flex items-center gap-2.5 hover:scale-105 active:scale-95 transition-transform duration-200 animate-slide-in-up"
        >
          {isPlaying ? (
            <span aria-hidden="true" className="flex items-end gap-[3px] h-4">
              {[0, 0.2, 0.4, 0.1].map((d, i) => (
                <span key={i} className="eq-bar w-[3px] h-full rounded-full bg-[#c8316f]" style={{ animationDelay: `${d}s` }} />
              ))}
            </span>
          ) : (
            <VolumeX size={16} aria-hidden="true" />
          )}
          <span className="text-xs font-semibold tracking-wide">{isPlaying ? 'Music on' : 'Music off'}</span>
        </button>
      )}
    </>
  )
}

// ================= GLOBAL ANIMATIONS + DARK MODE STYLES =================
// Dark mode for the lower sections works by re-coloring the common Tailwind
// classes inside any element marked with the `dm` class while the page is in
// dark mode (data-theme="dark" on the page wrapper).
const PAGE_STYLES = String.raw`
/* ---------- shared keyframes ---------- */
@keyframes pf-rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
@keyframes pf-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pf-pop { from { opacity: 0; transform: translateY(26px) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes pf-word { from { opacity: 0; transform: translateY(105%) rotate(4deg); } to { opacity: 1; transform: none; } }
@keyframes pf-letter { from { opacity: 0; transform: translateY(-40%) scale(1.15); filter: blur(6px); } to { opacity: 1; transform: none; filter: blur(0); } }
@keyframes pf-photo { from { opacity: 0; transform: translateX(-50%) translateY(60px) scale(.97); } to { opacity: 1; transform: translateX(-50%); } }
@keyframes pf-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.012); } }
@keyframes pf-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes pf-dot { from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: scale(1); } }
@keyframes pf-ping { 0% { opacity: .8; transform: scale(1); } 80%,100% { opacity: 0; transform: scale(3.2); } }
@keyframes pf-hl { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }
@keyframes pf-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes pf-blob { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-20px) scale(1.12); } }
@keyframes pf-twinkle { 0%,100% { opacity: .15; transform: scale(.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1) rotate(90deg); } }
@keyframes pf-shimmer { to { background-position: 200% center; } }
@keyframes pf-wave { 0%,100% { transform: translateY(0); } 20% { transform: translateY(-12%); color: rgba(200,49,111,.35); } 40% { transform: translateY(0); } }
@keyframes pf-float-photo { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-18px) rotate(.4deg); } }
@keyframes pf-bob { 0%,100% { transform: translate(0,0); } 50% { transform: translate(4px,-14px); } }
@keyframes pf-bob-sm { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }

/* ---------- HOME extras ---------- */
.{ background-size: 200% auto; animation: pf-shimmer 4s linear infinite; }
.h-twinkle { animation: pf-twinkle 3.2s ease-in-out infinite; }
.h-parallax { transition: transform .5s cubic-bezier(.2,.7,.2,1); will-change: transform; }

/* ---------- ABOUT (plays when the section scrolls into view) ---------- */
.ab .ab-word, .ab .ab-fade, .ab .ab-letter, .ab .ab-photo, .ab .ab-dot, .ab .ab-ping { opacity: 0; }
.ab .ab-line { transform: scaleX(0); transform-origin: left; }
.ab .ab-draw { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ab .ab-dot, .ab .ab-ping { transform-box: fill-box; transform-origin: center; }
.ab .ab-photo { transform: translateX(-50%); }
.ab mark.ab-hl { color: inherit; background: linear-gradient(transparent 62%, rgba(200,49,111,.28) 62%) no-repeat 0 100% / 0% 100%; padding: 0 2px; }
.ab.in .ab-word { animation: pf-word .8s cubic-bezier(.2,.7,.2,1) both; }
.ab.in .ab-fade { animation: pf-rise .8s cubic-bezier(.2,.7,.2,1) both; }
.ab.in .ab-letter {
  animation: pf-letter .9s cubic-bezier(.2,.7,.2,1) both, pf-wave 3.5s ease-in-out infinite;
  animation-delay: var(--d, 0s), calc(1.6s + var(--w, 0s));
}
.ab.in .ab-photo { animation: pf-photo 1.3s cubic-bezier(.2,.7,.2,1) both; }
.ab.in .ab-breathe { animation: pf-float-photo 5s ease-in-out 1.6s infinite; }
.ab.in .ab-callout { animation: pf-bob 3.8s ease-in-out infinite; animation-delay: var(--b, 2s); }
.ab-icon { animation: pf-bob-sm 3.6s ease-in-out infinite; }
.group\/fact:hover .ab-icon { animation: none; }
.ab.in .ab-callout:hover .ab-fade { animation: none; opacity: 1; }
.ab.in .ab-line { animation: pf-line .7s cubic-bezier(.2,.7,.2,1) .1s both; }
.ab.in .ab-draw { animation: pf-draw .7s ease-out both; }
.ab.in .ab-dot { animation: pf-dot .35s ease-out both; }
.ab.in .ab-ping { animation: pf-ping 2.4s ease-out infinite; }
.ab.in mark.ab-hl { animation: pf-hl .9s cubic-bezier(.2,.7,.2,1) both; }
.ab-blob { animation: pf-blob 12s ease-in-out infinite; }
.ab-callout:hover .ab-ping { animation-duration: 1s; }

/* ---------- WORK: content animates every time you switch ---------- */
.work-swap { animation: pf-fade .45s ease both; }
.work-card { animation: pf-pop .6s cubic-bezier(.2,.7,.2,1) both; }
.work-blurb { animation: pf-rise .5s cubic-bezier(.2,.7,.2,1) both; }
.work-tab-count { display: inline-block; transition: transform .3s; }
button:hover > .work-tab-count { transform: translateY(-3px); }

/* ---------- nav click: section entrance ---------- */
/* background blobs (.absolute) are left alone so their positioning stays intact */
.pf-hide > :not(.absolute) { opacity: 0; }
.pf-replay > :not(.absolute) { animation: pf-rise .8s cubic-bezier(.2,.7,.2,1) both; }
.pf-replay > :not(.absolute):nth-child(2) { animation-delay: .12s; }
.pf-replay > :not(.absolute):nth-child(3) { animation-delay: .24s; }
.pf-replay > :not(.absolute):nth-child(n+4) { animation-delay: .36s; }

/* ---------- generic section heading reveal ---------- */
.pf-rise { animation: pf-rise .7s cubic-bezier(.2,.7,.2,1) both; }


/* ---------- SKILLS: plays when scrolled into view + on every category switch ---------- */
@keyframes sk-pop { from { opacity: 0; transform: translateY(18px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes sk-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes sk-slide { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
@keyframes sk-spin-in { from { opacity: 0; transform: rotate(-90deg) scale(.4); } to { opacity: 1; transform: none; } }
.sk .sk-chip, .sk .sk-cat, .sk .sk-head { opacity: 0; }
.sk .sk-bar { transform: scaleX(0); transform-origin: left; }
.sk.sk-in .sk-cat { animation: sk-slide .55s cubic-bezier(.2,.7,.2,1) both; }
.sk.sk-in .sk-head { animation: pf-rise .5s cubic-bezier(.2,.7,.2,1) both; }
.sk.sk-in .sk-icon { animation: sk-spin-in .6s cubic-bezier(.2,.7,.2,1) both; }
.sk.sk-in .sk-chip { animation: sk-pop .55s cubic-bezier(.2,.7,.2,1) both; }
.sk.sk-in .sk-bar { animation: sk-fill .5s cubic-bezier(.2,.7,.2,1) both; }
@media (prefers-reduced-motion: reduce) {
  .sk .sk-chip, .sk .sk-cat, .sk .sk-head { opacity: 1 !important; animation: none !important; }
  .sk .sk-bar { transform: none !important; animation: none !important; }
}

/* ---------- DARK MODE for lower sections (.dm) ---------- */
[data-theme=dark] .dm .bg-white { background-color: #1a1a1a; }
[data-theme=dark] .dm .bg-white\/90 { background-color: rgba(26,26,26,.9); }
[data-theme=dark] .dm .bg-gray-50 { background-color: #161616; }
[data-theme=dark] .dm .bg-gray-100 { background-color: #232323; }
[data-theme=dark] .dm .bg-gray-900 { background-color: #f4f4f4; }
[data-theme=dark] .dm .bg-gray-900.text-white { color: #111; }
[data-theme=dark] .dm .hover\:bg-gray-50:hover { background-color: #1f1f1f; }
[data-theme=dark] .dm .hover\:bg-gray-100:hover { background-color: #262626; }
[data-theme=dark] .dm .hover\:bg-gray-200:hover { background-color: #2e2e2e; }
[data-theme=dark] .dm .group:hover .group-hover\:bg-white { background-color: #262626; }

[data-theme=dark] .dm .text-gray-900 { color: #f5f5f5; }
[data-theme=dark] .dm .text-gray-800 { color: #e6e6e6; }
[data-theme=dark] .dm .text-gray-700 { color: #d4d4d4; }
[data-theme=dark] .dm .text-gray-600 { color: #b5b5b5; }
[data-theme=dark] .dm .text-gray-500 { color: #9b9b9b; }
[data-theme=dark] .dm .text-gray-400 { color: #7c7c7c; }
[data-theme=dark] .dm .text-gray-300 { color: #4f4f4f; }
[data-theme=dark] .dm .hover\:text-gray-500:hover { color: #9b9b9b; }
[data-theme=dark] .dm .hover\:text-gray-600:hover { color: #b5b5b5; }

[data-theme=dark] .dm .border-gray-50,
[data-theme=dark] .dm .border-gray-100,
[data-theme=dark] .dm .border-gray-200 { border-color: rgba(255,255,255,.09); }
[data-theme=dark] .dm .border-gray-300 { border-color: rgba(255,255,255,.2); }
[data-theme=dark] .dm .hover\:border-gray-900:hover { border-color: #f5f5f5; }
[data-theme=dark] .dm .shadow-sm { box-shadow: 0 1px 2px rgba(0,0,0,.4); }
`

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [selectedCert, setSelectedCert] = useState<typeof certificates[number] | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeDesignCategory, setActiveDesignCategory] = useState<string | null>(null)
  const [activeSubFolder, setActiveSubFolder] = useState<string | null>(null)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const aboutReveal = useScrollReveal<HTMLDivElement>(0.2)
  const heroRef = useRef<HTMLElement>(null)

  // Hero: photo, chips and glow follow the mouse a little (parallax)
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--px', `${x}px`)
    el.style.setProperty('--py', `${y}px`)
    el.style.setProperty('--mx', `${(x / r.width - 0.5) * 2}`)
    el.style.setProperty('--my', `${(y / r.height - 0.5) * 2}`)
  }
  const handleHeroMouseLeave = () => {
    heroRef.current?.style.setProperty('--mx', '0')
    heroRef.current?.style.setProperty('--my', '0')
  }

  // ================= WORK TAB (Projects / Designs / Videos) =================
  type WorkTab = 'projects' | 'designs' | 'videos'
  const [workTab, setWorkTab] = useState<WorkTab>('projects')
  const [activeProjectGroup, setActiveProjectGroup] = useState<ProjectGroup>('Advance')
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(null)
  const [activeVideoCategory, setActiveVideoCategory] = useState<string | null>(null)
  const [videoFormat, setVideoFormat] = useState<'all' | 'mobile' | 'web'>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const switchWorkTab = (tab: WorkTab) => {
    setWorkTab(tab)
    setActiveCategory('All')
    setActiveProjectGroup('Advance')
    setActiveDesignCategory(null)
    setActiveSubFolder(null)
    setActiveVideoCategory(null)
    setVideoFormat('all')
    setLightboxIndex(null)
  }

  const [copiedDiscord, setCopiedDiscord] = useState(false)

  const DISCORD_USERNAME = 'seikiiiiii_'

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_USERNAME)
      setCopiedDiscord(true)
      setTimeout(() => setCopiedDiscord(false), 2000)
    } catch {
      // Clipboard not available — fail silently
    }
  }

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 50)
    return () => clearTimeout(t)
  }, [])


  // ================= ACTIVE SECTION (scroll-spy) =================
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = ['home', 'about', 'work', 'skills', 'experience', 'certificates']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Smooth automatic scrolling function
  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    setIsMenuOpen(false)

    const targetId = href.replace('#', '')
    const elem = document.getElementById(targetId)

    if (elem) {
      animateOnArrival(elem, targetId)
      elem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // ================= REPLAY SECTION ANIMATION ON NAV CLICK =================
  // Hides the section while scrolling, then plays its entrance animation once you arrive.
  const [heroKey, setHeroKey] = useState(0)
  const animateOnArrival = (elem: HTMLElement, targetId: string) => {
    // 1) hide right away
    if (targetId === 'about') elem.classList.remove('in')
    else if (targetId !== 'home') {
      elem.classList.remove('pf-replay')
      elem.classList.add('pf-hide')
    }

    // 2) play when the smooth scroll ends
    let played = false
    const play = () => {
      if (played) return
      played = true
      window.removeEventListener('scrollend', play)
      if (targetId === 'home') {
        setHeroKey((k) => k + 1) // re-mounts the hero so all its animations run again
        return
      }
      void elem.offsetWidth // restart CSS animations
      if (targetId === 'about') elem.classList.add('in')
      else {
        elem.classList.remove('pf-hide')
        elem.classList.add('pf-replay')
      }
    }
    const alreadyThere = Math.abs(elem.getBoundingClientRect().top) < 8
    if (alreadyThere) {
      setTimeout(play, 60)
    } else {
      window.addEventListener('scrollend', play, { once: true })
      setTimeout(play, 1000) // fallback for browsers without scrollend
    }
  }

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certificates' },
  ]

  const skillGroups = [
    {
      category: 'Development',
      accent: 'purple',
      skills: [
        { name: 'HTML', level: '95%', icon: '/html-5.png' },
        { name: 'CSS', level: '90%', icon: '/css-3.png' },
        { name: 'JavaScript', level: '65%', icon: '/java-script.png' },
        { name: 'Python', level: '75%', icon: '/python.png' },
        { name: 'PHP', level: '70%', icon: '/php.png' },
        { name: 'C++', level: '50%', icon: '/c-.png' },
        { name: 'SQL', level: '70%', lucideIcon: Database },
        { name: 'MySQL', level: '70%', lucideIcon: Database },
        { name: 'React', level: '60%', lucideIcon: Component },
        { name: 'Next.js', level: '60%', lucideIcon: Layers },
        { name: 'Tailwind CSS', level: '75%', lucideIcon: Wind },
        { name: 'Git', level: '70%', lucideIcon: GitBranch },
        { name: 'GitHub', level: '75%', lucideIcon: Github },
        { name: 'Vercel', level: '75%', lucideIcon: Triangle },
      ],
    },
    {
      category: 'Web Design & Development',
      accent: 'pink',
      skills: [
        { name: 'Wix', level: '90%', lucideIcon: Globe },
        { name: 'Wix Classic Editor', level: '90%', lucideIcon: Globe },
        { name: 'Responsive Web Design', level: '95%', lucideIcon: MonitorSmartphone },
        { name: 'Website Development', level: '90%', lucideIcon: Zap },
        { name: 'Website Maintenance', level: '85%', lucideIcon: Wrench },
        { name: 'CMS', level: '80%', lucideIcon: Layers },
        { name: 'Website Content Management', level: '85%', lucideIcon: FileText },
        { name: 'Website Optimization', level: '75%', lucideIcon: Zap },
        { name: 'Website Troubleshooting', level: '85%', lucideIcon: Bug },
        { name: 'Page Management', level: '90%', lucideIcon: LayoutGrid },
        { name: 'SEO Fundamentals', level: '65%', lucideIcon: TrendingUp },
        { name: 'Google Search Console', level: '60%', lucideIcon: Search },
      ],
    },
    {
      category: 'UI/UX Design',
      accent: 'purple',
      skills: [
        { name: 'Figma', level: '100%', icon: '/figma.png' },
        { name: 'Adobe XD', level: '85%', icon: '/xd.png' },
        { name: 'UI Design', level: '95%', lucideIcon: Layout },
        { name: 'UX Design', level: '90%', lucideIcon: Users },
        { name: 'Wireframing', level: '95%', lucideIcon: PenTool },
        { name: 'Prototyping', level: '90%', lucideIcon: Workflow },
        { name: 'User Flow', level: '85%', lucideIcon: Workflow },
        { name: 'Design Systems', level: '80%', lucideIcon: Component },
        { name: 'Responsive Design', level: '95%', lucideIcon: MonitorSmartphone },
        { name: 'Mobile App Design', level: '85%', lucideIcon: Smartphone },
        { name: 'Web App Design', level: '90%', lucideIcon: Monitor },
        { name: 'Usability', level: '85%', lucideIcon: ThumbsUp },
      ],
    },
    {
      category: 'Graphic & Visual Design',
      accent: 'pink',
      skills: [
        { name: 'Canva', level: '100%', icon: '/palette.png' },
        { name: 'Adobe Photoshop', level: '80%', lucideIcon: ImageIcon },
        { name: 'Adobe Illustrator', level: '80%', lucideIcon: PenTool },
        { name: 'Graphic Design', level: '90%', lucideIcon: Paintbrush },
        { name: 'Layout Design', level: '90%', lucideIcon: LayoutTemplate },
        { name: 'Image Editing', level: '90%', lucideIcon: Crop },
        { name: 'Branding & Visual Design', level: '80%', lucideIcon: Palette },
        { name: 'Social Media Design', level: '85%', lucideIcon: Share2 },
      ],
    },
    {
      category: 'AI Tools & Workflows',
      accent: 'purple',
      skills: [
        { name: 'ChatGPT', level: '95%', lucideIcon: Sparkles },
        { name: 'Claude', level: '90%', lucideIcon: Bot },
        { name: 'Gemini', level: '90%', lucideIcon: Gem },
        { name: 'Perplexity', level: '85%', lucideIcon: Search },
        { name: 'AI-Assisted Development', level: '85%', lucideIcon: Cpu },
        { name: 'AI-Assisted Design', level: '90%', lucideIcon: Wand2 },
        { name: 'AI-Powered Research', level: '85%', lucideIcon: BookOpen },
        { name: 'AI Content Generation', level: '85%', lucideIcon: PenLine },
        { name: 'AI Image Generation', level: '80%', lucideIcon: ImageIcon },
        { name: 'Prompt Engineering', level: '80%', lucideIcon: MessageSquare },
      ],
    },
    {
      category: 'Technical & IT',
      accent: 'pink',
      skills: [
        { name: 'Debugging', level: '80%', lucideIcon: Bug },
        { name: 'Technical Troubleshooting', level: '85%', lucideIcon: Wrench },
        { name: 'Database Management', level: '70%', lucideIcon: Database },
        { name: 'API Fundamentals', level: '60%', lucideIcon: Plug },
        { name: 'Web Accessibility', level: '65%', lucideIcon: Accessibility },
        { name: 'Linux', level: '65%', lucideIcon: Terminal },
        { name: 'Operating Systems', level: '75%', lucideIcon: Monitor },
        { name: 'Cybersecurity Fundamentals', level: '70%', lucideIcon: Shield },
        { name: 'Computer Networking Fundamentals', level: '60%', lucideIcon: Network },
      ],
    },
    {
      category: 'Tools & Workflow',
      accent: 'purple',
      skills: [
        { name: 'Visual Studio Code', level: '90%', lucideIcon: Terminal },
        { name: 'Git & Version Control', level: '70%', lucideIcon: GitBranch },
        { name: 'GitHub', level: '75%', lucideIcon: Github },
        { name: 'Figma-to-Code Workflow', level: '90%', lucideIcon: Workflow },
        { name: 'Vercel', level: '75%', lucideIcon: Triangle },
        { name: 'pnpm', level: '70%', lucideIcon: Package },
        { name: 'Project Collaboration', level: '85%', lucideIcon: Users },
        { name: 'Problem Solving', level: '90%', lucideIcon: Lightbulb },
        { name: 'Documentation', level: '80%', lucideIcon: FileText },
      ],
    },
  ]


const designs = [
  { image: '/AICELLEROSALESSALMPLEWORK.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK1.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK2.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK3.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK4.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK5.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK6.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK7.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK8.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK9.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK10.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK11.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK12.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK13.png', category: 'Ad Creatives', subFolder: 'Set 1' },
  { image: '/AICELLEROSALESSALMPLEWORK15.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK16.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK17.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK18.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK19.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK20.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK21.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK22.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK23.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK24.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK25.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/AICELLEROSALESSALMPLEWORK26.png', category: 'Ad Creatives', subFolder: 'Set 2' },
  { image: '/1.png', category: 'Ad Creatives', subFolder: 'Set 3' },
  { image: '/2.png', category: 'Ad Creatives', subFolder: 'Set 3' },
  { image: '/3.png', category: 'Ad Creatives', subFolder: 'Set 3' },

  { image: '/clothad3.png', category: 'Ad Creatives', subFolder: 'Set 4' },
  { image: '/clothad4.png', category: 'Ad Creatives', subFolder: 'Set 4' },
  { image: '/clothad5.png', category: 'Ad Creatives', subFolder: 'Set 4' },
  { image: '/clothad7.png', category: 'Ad Creatives', subFolder: 'Set 4' },
  { image: '/clothad10.png', category: 'Ad Creatives', subFolder: 'Set 4' },
  { image: '/clothad11.png', category: 'Ad Creatives', subFolder: 'Set 4' },


  { image: '/beauty1.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty2.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty3.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty4.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty5.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty6.png', category: 'Ad Creatives', subFolder: 'Set 5' },
  { image: '/beauty7.png', category: 'Ad Creatives', subFolder: 'Set 5' },

  { image: '/foodad1.png', category: 'Ad Creatives', subFolder: 'Set 6' },
  { image: '/foodad2.png', category: 'Ad Creatives', subFolder: 'Set 6' },
  { image: '/foodad3.png', category: 'Ad Creatives', subFolder: 'Set 6' },
  { image: '/foodad4.png', category: 'Ad Creatives', subFolder: 'Set 6' },
  { image: '/foodad5.png', category: 'Ad Creatives', subFolder: 'Set 6' },

  { image: '/Cloth1.png', category: 'CLOTH', subFolder: 'Set 1' },
  { image: '/Cloth2.png', category: 'CLOTH', subFolder: 'Set 1' },
  { image: '/Cloth3.png', category: 'CLOTH', subFolder: 'Set 1' },
  { image: '/Cloth4.png', category: 'CLOTH', subFolder: 'Set 1' },
  { image: '/Cloth5.png', category: 'CLOTH', subFolder: 'Set 1' },
  { image: '/Cloth9.png', category: 'CLOTH', subFolder: 'Set 2' },
  { image: '/Cloth10.png', category: 'CLOTH', subFolder: 'Set 2' },
  { image: '/Cloth11.png', category: 'CLOTH', subFolder: 'Set 2' },
  { image: '/Cloth12.png', category: 'CLOTH', subFolder: 'Set 2' },
  { image: '/Cloth13.png', category: 'CLOTH', subFolder: 'Set 2' },

  { image: '/design-social-media.png', category: 'Social Media' },

  { image: '/design-logo.png', category: 'Logo' },

  { image: '/Meta1.png', category: 'Meta', subFolder: 'Set 1' },
  { image: '/Meta2.png', category: 'Meta', subFolder: 'Set 1' },
  { image: '/Meta3.png', category: 'Meta', subFolder: 'Set 1' },
  { image: '/Meta4.png', category: 'Meta', subFolder: 'Set 1' },

  { image: '/Product2.png', category: 'Product Design', subFolder: 'Set 1' },
  { image: '/Product3.png', category: 'Product Design', subFolder: 'Set 1' },
  { image: '/Product4.png', category: 'Product Design', subFolder: 'Set 1' },
  { image: '/Product5.png', category: 'Product Design', subFolder: 'Set 1' },
  { image: '/Product6.png', category: 'Product Design', subFolder: 'Set 2' },
  { image: '/Product7.png', category: 'Product Design', subFolder: 'Set 2' },
  { image: '/Product8.png', category: 'Product Design', subFolder: 'Set 2' },
  { image: '/Product9.png', category: 'Product Design', subFolder: 'Set 2' },
  { image: '/Product10.png', category: 'Product Design', subFolder: 'Set 3' },
  { image: '/Product11.png', category: 'Product Design', subFolder: 'Set 3' },
  { image: '/Product13.png', category: 'Product Design', subFolder: 'Set 3' },
  { image: '/Product14.png', category: 'Product Design', subFolder: 'Set 3' },
]
  const designCategoryList = designs
    .map((d) => d.category)
    .filter((cat, idx, arr) => arr.indexOf(cat) === idx)
  const designCategoryBlurbs: Record<string, string> = {
    'Ad Creatives': 'Eye-catching ad visuals designed to grab attention and drive engagement across digital campaigns.',
    'CLOTH': 'Fashion and apparel visual concepts blending clean layouts with a strong sense of style.',
    'Social Media': 'Scroll-stopping social content crafted for feeds, stories, and everyday brand presence.',
    'Logo': 'Brand identity marks built to be simple, memorable, and versatile across platforms.',
    'Meta': 'Ad and content designs tailored for Meta platforms like Facebook and Instagram.',
    'Product Design': 'Clean, detail-oriented visuals showcasing products in their best light.',
  }

  // ================= PROJECTS =================
  // `group` decides which sub-tab the project shows in: 'Advance' | 'Academic' | 'Trial'
  // `category` is the project type: 'Web' | 'Mobile' | 'System'
  const projects: Array<{
    title: string
    description: string
    tags: string[]
    image: string
    category: string
    group: ProjectGroup
    link?: string
    website?: string
    figma?: string
  }> = [
    {
      title: 'Onlook - Thesis Project',
      description: 'A web-based collaborative system designed to monitor, report, and assist missing and cognitively impaired individuals. Features include case management, incident mapping, real-time reporting, and data-driven analytics to support faster response and community collaboration.',
      tags: ['Figma', 'UI/UX', 'Design System'],
      image: '/newonlookbg.png',
      website: 'https://onlook-livid.vercel.app/',
      figma: 'https://www.figma.com/design/1j21q7Ymp2J8F1kNFUiET7/Onlook?t=9Y2YU2dMUX2gJL7T-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'Bank System',
      description: 'A modern banking application system featuring secure account management, transaction processing, fund transfers, balance tracking, and financial reporting with a focus on usability, security, and efficient banking operations.',
      tags: ['System ', 'Finance', 'UI/UX'],
      image: '/cbi-atm-cover.png',
      link: 'https://www.figma.com/design/8QRjN35QVqnhSKuUdcRgpn/BANK-SYSTEM?node-id=0-1&t=A3LZYwdV0pN0An9C-1',
      category: 'System',
      group: 'Academic',
    },
    {
      title: 'Converter System',
      description: 'A multi-purpose converter application that provides real-time currency conversion and supports various unit conversions, including length, weight, temperature, and volume, with a clean and intuitive user experience.',
      tags: ['System Design', 'Utility', 'Mobile'],
      image: '/currency-converter-cover.png',
      link: 'https://www.figma.com/design/HTviG6YNluJ5W8Uc1N5QxL/CONVERTER-SYSTEM?node-id=0-1&p=f&t=4H0fPzfBfzBv1hOp-0',
      category: 'System',
      group: 'Academic',
    },
    {
      title: 'Freshly Dropped',
      description: 'A comprehensive food delivery and marketplace platform designed to streamline online ordering, vendor management, product discovery, and real-time delivery tracking through an intuitive and user-friendly interface.',
      tags: ['E-Commerce', 'Mobile', 'Food Delivery'],
      image: '/freshlydropnew.png',
      link: 'https://www.figma.com/design/RJqXQCecjVqomkvtOgvUfx/Freshly-Dropped?t=jLGr8ymNClQSHL72-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'Flutter Mobile App',
      description: 'A modern cross-platform mobile application built with a focus on usability, accessibility, and performance, providing a consistent and engaging experience across multiple mobile devices.',
      tags: ['Flutter', 'Mobile', 'UI Design'],
      image: '/busybeenew.png',
      link: 'https://www.figma.com/design/PkV6mrlKLDxl1Ny3HPUZW1/Flutter-mobile-app?node-id=0-1&p=f&t=iSvAJasEP321GKaj-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'Aura Co. Website',
      description: 'A professional corporate website featuring modern design principles, responsive layouts, service presentation, company information, and user-focused navigation to enhance the overall digital experience.',
      tags: ['Web Design', 'UI/UX', 'Figma'],
      image: '/aura&conewbg.png',
      link: 'https://www.figma.com/design/58HwSxAIXk6U9hnIUc4NFc/Aura---Co.-Website?node-id=0-1&p=f&t=jCM8KGTrnHvm9W19-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'LifeHaven iOS App',
      description: 'A comprehensive health and wellness platform that promotes healthy lifestyles by providing fitness tracking, wellness monitoring, personalized goals, and easy access to health-related information.',
      tags: ['iOS', 'Mobile', 'Health App'],
      image: '/lifehavennew.png',
      link: 'https://www.figma.com/design/lcpe4JHUmionm4yfgHjnZ0/LIFEHAVEN-IOS-APP?node-id=0-1&p=f&t=JaCsUwDSOA9bcute-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'Pizza Mobile App',
      description: 'A user-friendly food delivery platform that streamlines the ordering process by providing restaurant browsing, menu management, order tracking, and fast delivery services through a responsive mobile interface.',
      tags: ['Mobile App', 'E-Commerce', 'UI/UX'],
      image: '/newpizza.png',
      link: 'https://www.figma.com/design/32TNLdaicalexwMrWKmWra/PIZZA-MOBILE-APP?node-id=0-1&p=f&t=RqTLXYmj0jULqNZZ-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'Digi Academia Website',
      description: 'A modern educational web platform that supports digital learning through course management, student engagement tools, educational resources, and an intuitive interface designed to improve the learning experience.',
      tags: ['Web Design', 'Education', 'UI/UX'],
      image: '/loginpagenewbg.jpg',
      link: 'https://www.figma.com/design/9uQZnejw6o8yXbFgYxBLyU/DIGI-ACADEMIA-WEBSITE?node-id=0-1&p=f&t=MDYmfWXRw2fz8TBD-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'Skincare Mobile App',
      description: 'A modern skincare and beauty platform that offers personalized product recommendations, skincare tracking, beauty tips, and a seamless shopping experience through an intuitive mobile interface.',
      tags: ['Mobile', 'Beauty', 'UI Design'],
      image: '/skincarenew.png',
      link: 'https://www.figma.com/design/HnbGL83GBrmEbUxXdlDTzY/SKINCARE-MOBILE-APP?node-id=0-1&p=f&t=ayOWQcWdiaMiR1C0-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'FilmTrack Website',
      description: 'A modern movie tracking platform that allows users to browse films, maintain personal watchlists, share reviews, rate content, and stay updated with the latest movie releases.',
      tags: ['PHP', 'Web App', 'UI/UX'],
      image: '/filmtracknewbg.png',
      link: 'https://www.figma.com/design/bLes37eN9u3aa13n4X2n4b/FILMTRACK-WEBSITE-PHP?node-id=0-1&p=f&t=xNK21DHHM5u1Y183-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'Travel Mobile App',
      description: 'A comprehensive travel platform that simplifies trip planning by offering destination exploration, itinerary management, accommodation booking, and travel recommendations in a modern and intuitive interface.',
      tags: ['Mobile', 'Travel', 'UI Design'],
      image: '/travelnew.png',
      link: 'https://www.figma.com/design/pPCwRmSdrq87AmdbtKWzv2/TRAVEL-MOBILE-APP?node-id=0-1&p=f&t=wP5c9EjzJ7jOpFxn-0',
      category: 'Mobile',
      group: 'Academic',
    },
    {
      title: 'Saint Matthew System',
      description: 'A comprehensive educational management platform that enhances school operations by providing efficient student information management, academic monitoring, faculty coordination, and administrative support in a user-friendly environment.',
      tags: ['System Design', 'Education', 'UI/UX'],
      image: '/newsainthdesigncover.png',
      link: 'https://www.figma.com/design/XmyRcz7gL3ekjjWBP5Qhh1/SAINT-MATTHEW-SYSTEM?node-id=0-1&p=f&t=gCr3fSVO0kAjYZ7p-0',
      category: 'System',
      group: 'Academic',
    },
    {
      title: 'Book E-Commerce',
      description: 'An e-commerce website concept designed for browsing and purchasing books through a clean, modern, and user-friendly online shopping experience.',
      tags: ['Web Design', 'E-Commerce', 'UI/UX'],
      image: '/book-ecom.png',
      link: 'https://www.figma.com/design/ncu16eexK4XUHavfcXDfcx/BOOK-ECOM?node-id=0-1&p=f&t=xxif6hGaBjYqnyjQ-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'Aicelle Naomi',
      description: 'A modern and visually engaging website design focused on creating a polished digital experience with intuitive navigation and user-centered interface design.',
      tags: ['Web Design', 'UI/UX', 'Figma'],
      image: '/aicelle-naomi.png',
      link: 'https://www.figma.com/design/VqQnqxrZGLtEoaihetBCXC/Aicelle-Naomi?node-id=0-1&p=f&t=AC86TVrVxcMeEeG4-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'E-Commerce Website',
      description: 'A modern e-commerce website concept designed to provide an intuitive online shopping experience with product browsing, organized categories, and user-friendly navigation.',
      tags: ['Web Design', 'E-Commerce', 'UI/UX'],
      image: '/ecommerce-website.png',
      link: 'https://www.figma.com/design/qdXZXMKLUHG7Aslk3HliK0/E-COMMERCE-WEBSITE?node-id=0-1&p=f&t=US3ria2yltkMHbLp-0',
      category: 'Web',
      group: 'Academic',
    },
    {
      title: 'Codekeeper - About Us Redesign',
      description: 'A modern About Us page redesign created for Codekeeper, focused on improving visual hierarchy, brand presentation, and user experience through a clean and professional web design.',
      tags: ['Web Design', 'UI/UX', 'Website Redesign'],
      image: '/1786219645455.jpg',
      link: 'https://www.figma.com/design/8ozBiDxdouvCTCwCs07Nr7/CODEKEEPER-ABOUT-US-REDESIGN-TRIAL?node-id=0-1&p=f&t=2XmRObcCFuYf0EkN-0',
      category: 'Web',
      group: 'Trial',
    },
    {
      title: 'BusyBee',
      description: 'A modern web design concept for BusyBee, focused on creating a clean, engaging, and user-friendly digital experience with clear visual hierarchy and intuitive navigation.',
      tags: ['Web Design', 'UI/UX', 'Website Design'],
      image: '/1786220439506.jpg',
      link: 'https://www.figma.com/design/upS0KtTGWiYRcYSo2nA4AA/BusyBee?t=2XmRObcCFuYf0EkN-0',
      category: 'Web',
      group: 'Trial',
    },

  ]

  const socialLinks = [
    { name: 'Facebook', url: 'https://www.facebook.com/seikii08/', icon: <Facebook size={20} /> },
    { name: 'Instagram', url: 'https://www.instagram.com/seikiiiiii_/', icon: <Instagram size={20} /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aicelle-r-66298537b/', icon: <Linkedin size={20} /> },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@aicelleeeee_',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.25 1.96 3.69 2.32v3.9c-1.52-.13-3.01-.71-4.24-1.66-.46-.35-.88-.75-1.25-1.19v7.19c.04 2.22-.92 4.38-2.58 5.82-1.74 1.51-4.14 2.14-6.42 1.69-2.56-.51-4.71-2.43-5.55-4.89-.9-2.65-.18-5.7 1.83-7.65 1.66-1.61 4.07-2.31 6.34-1.84v3.9c-1.21-.33-2.53-.05-3.51.72-.94.75-1.42 1.96-1.3 3.16.14 1.34.99 2.51 2.24 3.03 1.25.53 2.73.32 3.77-.52.82-.67 1.25-1.7 1.23-2.76V0z"/>
        </svg>
      )
    },
    { name: 'GitHub', url: 'https://github.com/aicellerosales08', icon: <Github size={20} /> },
    {
      name: 'Discord',
      url: '',
      isDiscord: true,
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.076.076 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.673-3.549-13.66a.06.06 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
        </svg>
      ),
    },
  ]

  // ================= VIDEO EDITING =================
  // Add your edited videos here. The tab shows a "coming soon" card until this list has items.
  // HOW TO ADD ONE: copy one of the templates at the bottom of this list,
  // remove the // at the start of each line, then fill in your details.
  //   orientation: 'portrait'  → Reels / TikTok / Shorts (shows in the "Short-form" row)
  //   orientation: 'landscape' → normal 16:9 videos (shows in the "Long-form" row)
  //   category                 → videos with the same category are grouped in the side list
  const videos: VideoItem[] = [
    {
      title: 'KairOS App Promo',
      description: 'Vertical product promo for a productivity app, with kinetic typography, UI showcase, and smooth light/dark transitions.',
      tags: ['Motion Graphics', 'Product Promo', 'UI Showcase'],
      category: 'Product Promo',
      source: 'file',
      url: '/kairos-promo.mp4',
      thumbnail: '/kairos-promo.png',
      orientation: 'portrait',
    },
    {
      title: 'Kconnect App Promo · Web',
      description: 'Widescreen launch promo for a club and team management app, walking through events, member approvals and reports.',
      tags: ['Motion Graphics', 'Product Promo', 'UI Showcase'],
      category: 'Product Promo',
      source: 'file',
      url: '/kconnect-promo-web.mp4',
      thumbnail: '/kconnect-promo-web.jpg',
      orientation: 'landscape',
      duration: '0:41',
    },
    {
      title: 'Kconnect App Promo · Mobile',
      description: 'The same Kconnect promo re-cut in 9:16 for Reels, TikTok and Stories.',
      tags: ['Motion Graphics', 'Product Promo', 'Vertical Cut'],
      category: 'Product Promo',
      source: 'file',
      url: '/kconnect-promo-mobile.mp4',
      thumbnail: '/kconnect-promo-mobile.jpg',
      orientation: 'portrait',
      duration: '0:41',
    },
    {
      title: 'POV: One Team for Your Event Catering',
      description: 'POV-style reel showing a full-service pizza catering setup at an outdoor event.',
      tags: ['Reels', 'Food', 'Events'],
      category: 'Food & Catering',
      source: 'file',
      url: '/pov-one-team-catering.mp4',
      thumbnail: '/pov-one-team-catering.jpg',
      orientation: 'portrait',
      duration: '0:16',
    },
    {
      title: 'The Art of Catering',
      description: 'Fast-paced reel of pizzas and grazing platters coming together, with elegant title text.',
      tags: ['Reels', 'Food', 'Fast Cuts'],
      category: 'Food & Catering',
      source: 'file',
      url: '/art-of-catering.mp4',
      thumbnail: '/art-of-catering.jpg',
      orientation: 'portrait',
      duration: '0:12',
    },
    {
      title: 'Made by Hand. Made with Passion.',
      description: 'Moody, cinematic close-ups of dough, sauce and melting cheese, from hand to oven.',
      tags: ['Reels', 'Food', 'Cinematic'],
      category: 'Food & Catering',
      source: 'file',
      url: '/made-by-hand.mp4',
      thumbnail: '/made-by-hand.jpg',
      orientation: 'portrait',
      duration: '0:15',
    },
    {
      title: 'Behind the Scenes: Making Our Pizzas',
      description: 'Behind-the-scenes reel from sauce to oven to box, with on-screen captions telling the story.',
      tags: ['Reels', 'Food', 'Behind the Scenes'],
      category: 'Food & Catering',
      source: 'file',
      url: '/behind-the-scenes-pizzas.mp4',
      thumbnail: '/behind-the-scenes-pizzas.jpg',
      orientation: 'portrait',
      duration: '0:20',
    },
    {
      title: 'Boutique Try-On Reel',
      description: 'Outfit try-on reel for a fashion boutique, cutting between dresses and styling looks.',
      tags: ['Reels', 'Fashion', 'Try-On'],
      category: 'Fashion',
      source: 'file',
      url: '/annex-try-on.mp4',
      thumbnail: '/annex-try-on.jpg',
      orientation: 'portrait',
      duration: '0:37',
    },

    // ---------- TEMPLATE: video file in /public (vertical reel) ----------
    // {
    //   title: 'Skincare Brand Reel',
    //   description: 'Short description of the edit.',
    //   tags: ['Reels', 'Color Grading', 'Captions'],
    //   category: 'Social Media Reels',
    //   source: 'file',
    //   url: '/videos/skincare-reel.mp4',
    //   thumbnail: '/videos/skincare-reel.png', // optional
    //   orientation: 'portrait',
    //   duration: '0:30', // optional
    // },

    // ---------- TEMPLATE: YouTube Shorts / TikTok-style (vertical) ----------
    // {
    //   title: 'Cafe Promo Short',
    //   tags: ['Shorts', 'Food'],
    //   category: 'Social Media Reels',
    //   source: 'youtube',
    //   url: 'https://youtube.com/shorts/XXXXXXXXXXX',
    //   orientation: 'portrait',
    // },

    // ---------- TEMPLATE: YouTube / Vimeo (horizontal 16:9) ----------
    // {
    //   title: 'Company Intro Video',
    //   description: 'Short description of the edit.',
    //   tags: ['Corporate', 'Motion Graphics'],
    //   category: 'Brand Videos',
    //   source: 'youtube', // or 'vimeo'
    //   url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
    //   orientation: 'landscape',
    //   duration: '1:45',
    // },

    // ---------- TEMPLATE: Google Drive (set sharing to "Anyone with the link") ----------
    // {
    //   title: 'Product Ad',
    //   tags: ['Ads'],
    //   category: 'Ads',
    //   source: 'drive',
    //   url: 'https://drive.google.com/file/d/XXXXXXXXXXXX/view?usp=sharing',
    //   thumbnail: '/videos/product-ad.png', // Drive has no auto thumbnail, so add one
    //   orientation: 'landscape',
    // },
  ]

  // Short text shown above the videos for each category (optional)
  const videoCategoryBlurbs: Record<string, string> = {
    'Product Promo': 'Promo videos that show off apps and products with motion, typography and clean UI shots.',
    'Social Media Reels': 'Short-form edits for Reels, TikTok and Shorts, made to stop the scroll.',
    'Food & Catering': 'Reels for a pizza catering business: behind the scenes, cinematic close-ups and event POVs.',
    Fashion: 'Try-on and styling reels made for fashion and boutique brands.',
    'Brand Videos': 'Longer edits that tell a brand’s story.',
    Ads: 'Video ads built to grab attention fast and drive action.',
  }
  const videoCategoryList = videos
    .map((v) => v.category)
    .filter((c): c is string => Boolean(c))
    .filter((c, idx, arr) => arr.indexOf(c) === idx)
  const videosInCategory = activeVideoCategory
    ? videos.filter((v) => v.category === activeVideoCategory)
    : videos
  // Mobile = vertical 9:16, Web = horizontal 16:9
  const mobileCount = videosInCategory.filter((v) => v.orientation === 'portrait').length
  const webCount = videosInCategory.length - mobileCount
  const portraitVideos =
    videoFormat === 'web' ? [] : videosInCategory.filter((v) => v.orientation === 'portrait')
  const landscapeVideos =
    videoFormat === 'mobile' ? [] : videosInCategory.filter((v) => v.orientation !== 'portrait')
  // Order used by the player's next / previous buttons (same order as on screen)
  const videoPlayOrder = [...portraitVideos, ...landscapeVideos]
  const selectedVideo = selectedVideoIndex !== null ? videoPlayOrder[selectedVideoIndex] ?? null : null
  const goToVideo = (step: number) =>
    setSelectedVideoIndex((i) =>
      i === null ? i : (i + step + videoPlayOrder.length) % videoPlayOrder.length
    )

  // Video player keyboard controls: Esc closes, arrows go to the next / previous video
  useEffect(() => {
    if (selectedVideoIndex === null) return
    const total = videoPlayOrder.length
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideoIndex(null)
      if (total > 1 && e.key === 'ArrowRight') setSelectedVideoIndex((i) => (i === null ? i : (i + 1) % total))
      if (total > 1 && e.key === 'ArrowLeft') setSelectedVideoIndex((i) => (i === null ? i : (i - 1 + total) % total))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedVideoIndex, videoPlayOrder.length])



  const certificates = [
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      issueDate: 'Oct 18, 2025',
      image: '/cert-cybersecurity.png',
      badge: '/INTRO_CYBER.png',
    },
    {
      title: 'Operating Systems Basics',
      issuer: 'Cisco Networking Academy',
      issueDate: 'Oct 18, 2025',
      image: '/cert-operating-systems.png',
      badge: '/OSB.png',
    },
    {
      title: 'Linux Essentials',
      issuer: 'Cisco Networking Academy',
      issueDate: 'Dec 14, 2025',
      image: '/cert-linux.png',
      badge: '/LINUX.png',
    },
    {
      title: 'IT Specialist - Cybersecurity',
      issuer: 'Pearson',
      issueDate: 'Apr 30, 2026',
      image: '/cert-it-specialist.png',
      badge: '/ITS-Badges-Cybersecurity.png',
    },
  ]

  // ================= WORK SECTION: derived data =================
  const projectGroupList: ProjectGroup[] = ['Advance', 'Academic', 'Trial']
  const projectGroupLabel: Record<ProjectGroup, string> = {
    Advance: 'Advanced',
    Academic: 'Academic',
    Trial: 'Trial',
  }
  const projectGroupBlurbs: Record<ProjectGroup, string> = {
    Advance: 'My strongest work, including live sites and full product designs built end to end.',
    Academic: 'Projects built during my BS Information Technology studies, from systems to mobile apps.',
    Trial: 'Design tests and trial tasks completed for companies during the hiring process.',
  }
  const projectTypeLabel: Record<string, string> = {
    Web: 'Website',
    Mobile: 'Mobile app',
    System: 'System',
  }
  const projectTypePlural: Record<string, string> = {
    Web: 'Websites',
    Mobile: 'Mobile apps',
    System: 'Systems',
  }
  // "Onlook - Thesis Project" → name "Onlook", note "Thesis Project"
  const splitProjectTitle = (title: string) => {
    const [name, ...rest] = title.split(' - ')
    return { name, note: rest.join(' - ') }
  }
  const projectsInGroup = projects.filter((p) => p.group === activeProjectGroup)
  const projectTypes = projectsInGroup
    .map((p) => p.category)
    .filter((c, idx, arr) => arr.indexOf(c) === idx)
  const filteredProjects = projectsInGroup.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  )
  const featuredProject = projectsInGroup.find((p) => Boolean(p.website))
  const showFeatured = activeCategory === 'All' && Boolean(featuredProject)
  const gridProjects = showFeatured
    ? filteredProjects.filter((p) => p !== featuredProject)
    : filteredProjects

  // Friendlier names for design folders (the folder keys in `designs` stay the same)
  const designCategoryLabel: Record<string, string> = {
    'Ad Creatives': 'Ad creatives',
    CLOTH: 'Clothing',
    'Social Media': 'Social media',
    Logo: 'Logo',
    Meta: 'Meta ads',
    'Product Design': 'Product visuals',
  }
  const currentDesignCategory = activeDesignCategory ?? designCategoryList[0]
  const designsInCategory = designs.filter((d) => d.category === currentDesignCategory)
  const designSets = designsInCategory
    .map((d) => d.subFolder)
    .filter((s): s is string => Boolean(s))
    .filter((s, idx, arr) => arr.indexOf(s) === idx)
  const designsShown = activeSubFolder
    ? designsInCategory.filter((d) => d.subFolder === activeSubFolder)
    : designsInCategory

  // Lightbox keyboard controls: Esc closes, arrows move between designs
  useEffect(() => {
    if (lightboxIndex === null) return
    const total = designsShown.length
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? i : (i + 1) % total))
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i === null ? i : (i - 1 + total) % total))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, designsShown.length])

  return (
    <div
      data-theme={isDark ? 'dark' : 'light'}
      className={`min-h-screen scroll-smooth transition-colors duration-500 ${isDark ? 'bg-[#111] text-gray-100' : 'bg-white text-gray-900'}`}
    >
      <style>{PAGE_STYLES}</style>

      {/* ================= NAVIGATION (pill) ================= */}
      <nav className="fixed top-4 lg:top-9 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[1100px]">
        <div
          className={`h-[54px] pl-5 pr-2 md:px-[18px] rounded-full flex items-center justify-between backdrop-blur-md transition-colors duration-300 ${
            isDark ? 'bg-[#1c1c1c]/90' : 'bg-[#f1f2f2]/90'
          }`}
        >
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className={`${pacifico.className} text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            Aicelle
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative text-sm py-1 transition-colors duration-200 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:rounded-full after:bg-current after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0'
                  } ${
                    isActive
                      ? isDark ? 'text-white' : 'text-gray-900'
                      : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* Light / dark toggle */}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className={`group relative w-10 h-10 rounded-full border flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 ${
                isDark ? 'bg-[#111] border-white/15 text-white hover:border-white/40' : 'bg-white border-gray-200 text-gray-900 hover:border-gray-400'
              }`}
            >
              <Sun
                size={16}
                className={`absolute transition-all duration-500 ${isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}
              />
              <Moon
                size={16}
                className={`absolute transition-all duration-500 ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}
              />
            </button>

            {/* Hire me */}
            <a
              href="mailto:aicellerosales08@gmail.com?subject=Project%20Inquiry%20-%20UI/UX%20%26%20Frontend&body=Hi%20Aicelle,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20with%20you."
              className={`hidden md:inline-flex px-6 py-2.5 rounded-full border-[1.5px] text-sm font-medium transition-colors duration-200 ${
                isDark
                  ? 'border-white text-white hover:bg-white hover:text-gray-900'
                  : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
              }`}
            >
              Hire me
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center ${isDark ? 'text-white' : 'text-gray-900'}`}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isMenuOpen && (
          <div
            className={`md:hidden mt-2 rounded-3xl px-4 py-4 space-y-1 shadow-lg animate-slide-in-up ${
              isDark ? 'bg-[#1c1c1c] text-white' : 'bg-[#f1f2f2] text-gray-900'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`block rounded-xl px-3 py-2.5 text-sm ${isActive ? 'font-semibold' : 'opacity-60'}`}
                >
                  {link.name}
                </a>
              )
            })}
            <a
              href="mailto:aicellerosales08@gmail.com"
              className={`block text-center mt-2 px-6 py-2.5 rounded-full border-[1.5px] text-sm font-medium ${
                isDark ? 'border-white' : 'border-gray-900'
              }`}
            >
              Hire me
            </a>
          </div>
        )}
      </nav>

{/* ================= 1. HOME / HERO ================= */}
      <style>{`
        @keyframes hero-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes hero-up { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-photo { from { opacity: 0; transform: translateY(70px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes hero-text-in { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes hero-spin { to { transform: rotate(360deg); } }
        @keyframes hero-glow { 0%,100% { opacity: .55; transform: translate(-50%,0) scale(1); } 50% { opacity: .85; transform: translate(-50%,0) scale(1.08); } }
        @keyframes hero-drop { 0% { top: 0; opacity: 1; } 80% { top: 46px; opacity: 0; } 100% { top: 0; opacity: 0; } }
        .h-up { animation: hero-up .9s cubic-bezier(.2,.7,.2,1) both; }
        .h-photo { animation: hero-photo 1.2s cubic-bezier(.2,.7,.2,1) .15s both; }
        .h-text-in { animation: hero-text-in 1.1s cubic-bezier(.2,.7,.2,1) both; }
        .h-float { animation: hero-float 5s ease-in-out infinite; }
        .h-spin { animation: hero-spin 14s linear infinite; }
        .h-glow { animation: hero-glow 6s ease-in-out infinite; }
        .h-drop { animation: hero-drop 2s ease-in-out infinite; }
        .hero-marquee { animation: hero-marquee 32s linear infinite; }
        .hero-marquee-wrap:hover .hero-marquee { animation-play-state: paused; }
      `}</style>
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className={`relative overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-[#111] text-white' : 'bg-[#fbf8f7] text-gray-900'
        }`}
      >
        {/* Soft background texture: faint grid fading out at the edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.5]"
          style={{
            backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.035)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.035)'} 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)',
          }}
        />

        {/* Spotlight that follows the mouse */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none z-[1]"
          style={{ background: `radial-gradient(520px circle at var(--px, 50%) var(--py, 40%), ${isDark ? 'rgba(200,49,111,.16)' : 'rgba(200,49,111,.09)'}, transparent 60%)` }}
        />

        {/* Twinkling sparkles */}
        <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none z-[2]">
          {[
            { pos: 'left-[8%] top-[32%]', size: 14, color: 'text-[#c8316f]/60', delay: '0s' },
            { pos: 'left-[22%] top-[78%]', size: 10, color: 'text-[#c8316f]/60', delay: '1.1s' },
            { pos: 'right-[10%] top-[30%]', size: 12, color: 'text-[#c8316f]/60', delay: '.6s' },
            { pos: 'right-[24%] top-[86%]', size: 16, color: 'text-[#c8316f]/60', delay: '1.8s' },
            { pos: 'left-[46%] top-[20%]', size: 9, color: 'text-[#c8316f]/60', delay: '2.4s' },
          ].map((s, i) => (
            <Sparkle key={i} size={s.size} fill="currentColor" strokeWidth={0} className={`h-twinkle absolute ${s.pos} ${s.color}`} style={{ animationDelay: s.delay }} />
          ))}
        </div>

        <div key={heroKey} className="relative flex flex-col pt-24 xl:pt-[40px] xl:min-h-screen">

          {/* ---------- BIG MOVING TEXT: CREATIVE ✦ DESIGN ✦ ... ---------- */}
          <div aria-hidden="true" className="hero-marquee-wrap relative z-[1] w-full overflow-hidden select-none h-text-in" style={{ animationDelay: '0.05s' }}>
            <div className="hero-marquee flex w-max items-center" style={{ animation: 'hero-marquee 32s linear infinite' }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {['CREATIVE', 'DESIGN', 'CREATIVE', 'DESIGN'].map((word, i) => (
                    <span key={i} className="flex items-center">
                      <span
                        className="whitespace-nowrap font-black leading-none tracking-[-0.03em] text-transparent text-[24vw] xl:text-[20vw]"
                        style={{ WebkitTextStroke: `1.5px ${isDark ? '#f4f4f4' : '#111'}` }}
                      >
                        {word}
                      </span>
                      <Sparkle
                        fill="currentColor"
                        strokeWidth={0}
                        className={`mx-[3vw] w-[7vw] h-[7vw] xl:w-[5vw] xl:h-[5vw] shrink-0 ${
                          i % 2 === 0 ? 'text-[#c8316f]' : 'text-[#c8316f]'
                        }`}
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ---------- PHOTO with glow ---------- */}
          <div className="relative z-[2] mx-auto w-[min(420px,88vw)] aspect-[3/4] -mt-[6vw] pointer-events-none xl:absolute xl:mt-0 xl:top-[118px] xl:bottom-0 xl:left-1/2 xl:-translate-x-1/2 xl:w-[52vw] xl:aspect-auto">
            <div
              className="h-parallax relative w-full h-full"
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -12px), calc(var(--my, 0) * -8px), 0)' }}
            >
            {/* glow behind */}
            <div
              aria-hidden="true"
              className="h-glow absolute left-1/2 bottom-[8%] w-[85%] aspect-square rounded-full blur-3xl -z-10"
              style={{ background: 'radial-gradient(circle, rgba(200,49,111,.45) 0%, rgba(200,49,111,.30) 45%, transparent 70%)' }}
            />
            <div className="h-photo relative w-full h-full">
              <Image
                src="/meeeeeee.png"
                alt="Aicelle Rosales"
                fill
                priority
                sizes="(max-width: 1280px) 88vw, 52vw"
                className="object-contain object-[center_bottom]"
              />
            </div>
            </div>
          </div>

          {/* ---------- FLOATING CHIPS around the photo (desktop) ---------- */}
          <div
            className="h-parallax hidden xl:block absolute inset-0 z-[3] pointer-events-none"
            style={{ transform: 'translate3d(calc(var(--mx, 0) * 18px), calc(var(--my, 0) * 12px), 0)' }}
          >
            <div className="h-up absolute right-[calc(50%+14vw)] top-[50%]" style={{ animationDelay: '0.9s' }}>
              <div
                className={`h-float flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md border ${
                  isDark ? 'bg-white/10 border-white/10' : 'bg-white/80 border-white'
                }`}
              >
                <span className="w-9 h-9 rounded-xl bg-[#c8316f] grid place-items-center text-white">
                  <PenTool size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] uppercase tracking-wider text-gray-500">Design</span>
                  <span className="block text-sm font-semibold">UI/UX &amp; Figma</span>
                </span>
              </div>
            </div>

            <div className="h-up absolute left-[calc(50%+14vw)] top-[68%]" style={{ animationDelay: '1.1s' }}>
              <div
                className={`h-float flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md border ${
                  isDark ? 'bg-white/10 border-white/10' : 'bg-white/80 border-white'
                }`}
                style={{ animationDelay: '1.5s' }}
              >
                <span className="w-9 h-9 rounded-xl bg-gray-900 grid place-items-center text-white">
                  <Code2 size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] uppercase tracking-wider text-gray-500">Build</span>
                  <span className="block text-sm font-semibold">Responsive websites</span>
                </span>
              </div>
            </div>

            {/* Rotating "open to work" seal */}
            <a
              href="mailto:aicellerosales08@gmail.com"
              aria-label="Email Aicelle"
              className="h-up pointer-events-auto group absolute left-[calc(50%+15vw)] top-[24%] w-[118px] h-[118px]"
              style={{ animationDelay: '1.3s' }}
            >
              <svg viewBox="0 0 120 120" className="h-spin absolute inset-0 w-full h-full">
                <defs>
                  <path id="hero-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text className="fill-current text-[10.5px] font-semibold tracking-[0.28em] uppercase">
                  <textPath href="#hero-circle">Open to work • Let&apos;s talk • </textPath>
                </text>
              </svg>
              <span
                className={`absolute inset-[30px] rounded-full grid place-items-center transition-transform duration-300 group-hover:scale-110 ${
                  isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'
                }`}
              >
                <ArrowUpRight size={24} className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
          </div>

          {/* ---------- Intro (left) + space for photo (middle) + tagline (right) ---------- */}
          <div className="relative z-[3] w-full flex flex-col items-center gap-12 px-6 pt-10 pb-16 xl:grid xl:grid-cols-[1fr_36vw_1fr] xl:items-start xl:gap-0 xl:px-[5%] xl:pt-0 xl:mt-[calc(100px-3.5vw)] xl:pb-[48px] xl:flex-1">

            {/* ---------- LEFT: intro ---------- */}
            <div className="w-full max-w-md xl:max-w-[380px]">
              <div className="h-up" style={{ animationDelay: '0.35s' }}>
                <div
                  className={`inline-flex items-center gap-2.5 pl-3 pr-4 py-1.5 rounded-full border mb-5 ${
                    isDark ? 'border-white/20 bg-white/5' : 'border-gray-900/15 bg-white/70'
                  }`}
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-semibold">Available for freelance</span>
                </div>
              </div>

              <p className="h-up text-lg text-gray-500" style={{ animationDelay: '0.45s' }}>
                Hi, I&apos;m <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Aicelle</span> 👋
              </p>

              <h2
                className="h-up text-[clamp(32px,2.6vw,42px)] font-bold tracking-tight leading-[1.05] mt-2 mb-4"
                style={{ animationDelay: '0.55s' }}
              >
                Web Designer
                <br />
                <span className="text-[#c8316f]">&amp; Developer</span>
              </h2>

              <p className="h-up text-base sm:text-[17px] text-gray-500 leading-relaxed" style={{ animationDelay: '0.65s' }}>
                I build thoughtful digital experiences that combine design, code and creativity.
              </p>

              <div className="h-up flex gap-3 sm:gap-4 mt-8" style={{ animationDelay: '0.75s' }}>
                <a
                  href="#work"
                  onClick={(e) => handleScrollTo(e, '#work')}
                  className={`group relative overflow-hidden flex-1 sm:flex-none sm:px-7 h-14 rounded-full inline-flex items-center justify-center gap-2 text-[15px] font-semibold shadow-lg hover:-translate-y-1 hover:shadow-xl active:scale-95 transition-all duration-300 ${
                    isDark ? 'bg-white text-gray-900' : 'bg-[#1c1c1c] text-white'
                  }`}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-white/25 skew-x-[-20deg] -translate-x-full group-hover:translate-x-[420%] transition-transform duration-700 ease-out" />
                  My Work
                  <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="/rosales_aicelle_resume.pdf"
                  download="rosales_aicelle_resume.pdf"
                  className={`group flex-1 sm:flex-none sm:px-7 h-14 rounded-full inline-flex items-center justify-center gap-2 text-[15px] font-semibold border-[1.5px] hover:-translate-y-1 active:scale-95 transition-all duration-300 ${
                    isDark ? 'border-white/30 hover:border-white' : 'border-gray-900/20 hover:border-gray-900 bg-white/60'
                  }`}
                >
                  Download CV
                  <Download size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>

              <div className="h-up flex flex-wrap gap-2.5 mt-8" style={{ animationDelay: '0.85s' }}>
                {socialLinks.map((social) =>
                  (social as any).isDiscord ? (
                    <button
                      key={social.name}
                      type="button"
                      onClick={handleCopyDiscord}
                      title={copiedDiscord ? 'Copied!' : `Discord: ${DISCORD_USERNAME} (click to copy)`}
                      aria-label="Copy Discord username"
                      className={`relative w-11 h-11 rounded-full border flex items-center justify-center [&_svg]:w-[18px] [&_svg]:h-[18px] hover:-translate-y-1 transition-all duration-300 ${
                        isDark
                          ? 'border-white/25 hover:bg-white hover:text-gray-900'
                          : 'border-gray-900/20 bg-white/60 hover:bg-gray-900 hover:text-white hover:border-gray-900'
                      }`}
                    >
                      {copiedDiscord ? <Check size={18} className="text-green-500" /> : social.icon}
                      {copiedDiscord && (
                        <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 text-white text-[11px] font-semibold px-2 py-1 rounded-md animate-fade-in">
                          Copied!
                        </span>
                      )}
                    </button>
                  ) : (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      aria-label={social.name}
                      className={`w-11 h-11 rounded-full border flex items-center justify-center [&_svg]:w-[18px] [&_svg]:h-[18px] hover:-translate-y-1 transition-all duration-300 ${
                        isDark
                          ? 'border-white/25 hover:bg-white hover:text-gray-900'
                          : 'border-gray-900/20 bg-white/60 hover:bg-gray-900 hover:text-white hover:border-gray-900'
                      }`}
                    >
                      {social.icon}
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Middle column: empty, the photo sits here */}
            <div className="hidden xl:block" />

            {/* ---------- RIGHT: tagline ---------- */}
            <div className="w-full max-w-md xl:w-[330px] xl:justify-self-end">
              <p className="h-up flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gray-500 mb-4" style={{ animationDelay: '0.6s' }}>
                <span className="w-8 h-px bg-current" />
                CREATIVITY WITH PURPOSE
              </p>
              <h2 className="h-up text-[clamp(28px,2.2vw,34px)] font-bold leading-[1.1] tracking-tight" style={{ animationDelay: '0.7s' }}>
                Thoughtful design.
                <br />
                <span className="text-gray-400">Seamless experiences.</span>
              </h2>
              <p className="h-up text-base sm:text-[17px] text-gray-500 leading-relaxed mt-4" style={{ animationDelay: '0.8s' }}>
                I turn ideas into intuitive websites that connect brands with people.
              </p>

              {/* mini stats */}
              <div className="h-up flex gap-8 mt-6" style={{ animationDelay: '0.9s' }}>
                {[
                  { value: projects.length, label: 'Projects' },
                  { value: designs.length, label: 'Designs' },
                  { value: 4, label: 'Roles' },
                ].map((stat) => (
                  <div key={stat.label} className="group cursor-default">
                    <p className="text-3xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#c8316f]">
                      <CountUp end={stat.value} suffix="+" duration={1600} />
                    </p>
                    <p className="text-xs uppercase tracking-wider text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- Scroll indicator ---------- */}
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, '#about')}
            aria-label="Scroll to About"
            className="h-up hidden xl:flex absolute z-[3] right-[40px] bottom-[60px] flex-col items-center gap-3 text-gray-500 hover:text-current transition-colors"
            style={{ animationDelay: '1.2s' }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] [writing-mode:vertical-rl]">SCROLL</span>
            <span className="relative w-px h-[56px] bg-gray-400/60">
              <span className="h-drop absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-current" />
            </span>
          </a>
        </div>
      </section>

      {/* ================= 2. ABOUT SECTION ================= */}
      <section
        className={`relative overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-[#111] text-white' : 'bg-[#fbf8f7] text-gray-900'
        }`}
      >
        {/* ---------- TOOLS STRIP ---------- */}
        <div className={`relative z-[3] overflow-hidden ${isDark ? 'bg-[#1c1c1c]' : 'bg-[#2b2b2b]'} text-white`}>
          <div className="hero-marquee-wrap">
            <div className="hero-marquee flex w-max items-center py-3" style={{ animationDuration: '40s' }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                  {['Figma', 'Adobe XD', 'Canva', 'Wix', 'Shopify', 'HTML', 'CSS', 'JavaScript', 'Next.js', 'Tailwind CSS'].map((tool) => (
                    <span key={tool} className="flex items-center">
                      <span className="px-8 text-base md:text-lg whitespace-nowrap transition-colors duration-200 hover:text-[#ff7aac]">{tool}</span>
                      <span className="text-white/60">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Faint grid background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 top-12 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.04)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.04)'} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* id="about" lives here so clicking About lands below the tools strip */}
        <div
          id="about"
          ref={aboutReveal.ref}
          onMouseMove={(e) => {
            const el = e.currentTarget
            const r = el.getBoundingClientRect()
            el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 2}`)
            el.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 2}`)
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.setProperty('--mx', '0')
            e.currentTarget.style.setProperty('--my', '0')
          }}
          className={`ab ${aboutReveal.isVisible ? 'in' : ''} relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-6 items-stretch`}
        >
          {/* soft color blobs */}
          <div aria-hidden="true" className="ab-blob absolute -left-24 top-24 w-72 h-72 rounded-full blur-3xl opacity-40 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(200,49,111,.35), transparent 70%)' }} />
          <div aria-hidden="true" className="ab-blob absolute right-0 bottom-10 w-80 h-80 rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(200,49,111,.35), transparent 70%)', animationDelay: '-4s' }} />

          {/* ---------- LEFT: STORY ---------- */}
          <div className="relative min-w-0 pt-16 md:pt-24 lg:pb-24">
            <p className="ab-fade text-sm md:text-base font-semibold tracking-wide mb-8 inline-flex items-center gap-3" style={{ animationDelay: '.05s' }}>
              <span className="ab-line h-px w-10 bg-[#c8316f]" />
              <span>
                <span className="text-[#c8316f] font-bold">01 /</span>{' '}
                <span className={isDark ? 'text-gray-200' : 'text-gray-900'}>ABOUT ME</span>
              </span>
            </p>

            {/* Headline: words rise in one by one */}
            <h2 className="font-extrabold tracking-tight leading-[1.08] text-4xl sm:text-5xl xl:text-[58px]">
              {[
                { text: "Hi, I'm Aicelle.", cls: isDark ? 'text-white' : 'text-gray-900' },
                { text: 'I turn ideas into clean, easy-to-use digital experiences.', cls: 'text-[#c8316f]' },
              ].map((line, li) => (
                <span key={li} className={`block ${line.cls}`}>
                  {line.text.split(' ').map((word, wi) => (
                    <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                      <span className="ab-word inline-block" style={{ animationDelay: `${0.15 + li * 0.25 + wi * 0.06}s` }}>
                        {word}&nbsp;
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <div className={`mt-10 space-y-5 text-base md:text-[17px] leading-snug max-w-xl ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
              <p className="ab-fade" style={{ animationDelay: '.9s' }}>
                With a background in Information Technology, I bring{' '}
                <mark className="ab-hl" style={{ animationDelay: '1.4s' }}>design and development</mark> together
                to create intuitive, responsive websites that work on every screen.
              </p>
              <p className="ab-fade" style={{ animationDelay: '1.05s' }}>
                I work on client websites, web and mobile interfaces, and social media content—from
                planning and copywriting to design, video editing, and scheduling. My goal is to make
                every brand&apos;s digital presence{' '}
                <mark className="ab-hl" style={{ animationDelay: '1.6s' }}>clear, consistent, and engaging.</mark>
              </p>
            </div>

            {/* Quick facts card */}
            <div
              className={`ab-fade group/card relative mt-12 max-w-xl rounded-[1.75rem] px-6 sm:px-14 py-6 text-white grid grid-cols-1 sm:grid-cols-2 overflow-hidden transition-shadow duration-500 hover:shadow-[0_30px_70px_-25px_rgba(200,49,111,.55)] ${
                isDark ? 'bg-[#1c1c1c] border border-white/10' : 'bg-[#2b2b2b]'
              }`}
              style={{ animationDelay: '1.2s' }}
            >
              {/* moving shine on hover */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] -translate-x-full group-hover/card:translate-x-[450%] transition-transform duration-[1400ms] ease-out" />
              {[
                { icon: MapPin, label: 'Based in', value: 'Philippines · Open to remote' },
                { icon: GraduationCap, label: 'Education', value: 'BS Information Technology' },
                { icon: Layout, label: 'Focus', value: 'UI/UX · Web · Creative' },
                { icon: Award, label: 'Certifications', value: `${certificates.length} from Cisco & Pearson` },
              ].map((fact, i) => {
                const FactIcon = fact.icon
                return (
                  <div
                    key={fact.label}
                    className={`ab-fade group/fact relative flex items-center gap-3 py-6 sm:px-6 border-white/15 ${i < 3 ? 'border-b' : ''} ${
                      i >= 2 ? 'sm:border-b-0' : ''
                    } ${i % 2 === 0 ? 'sm:border-r' : ''}`}
                    style={{ animationDelay: `${1.35 + i * 0.1}s` }}
                  >
                    <span
                      className="ab-icon w-9 h-9 shrink-0 rounded-xl bg-white/5 grid place-items-center transition-all duration-300 group-hover/fact:bg-[#c8316f] group-hover/fact:-rotate-6 group-hover/fact:scale-110"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      <FactIcon size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-white/70">{fact.label}</p>
                      <p className="text-sm font-semibold">{fact.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ---------- RIGHT: PHOTO + CALLOUTS ---------- */}
          <div className="relative min-w-0 min-h-[520px] sm:min-h-[640px] lg:min-h-0">
            {/* Big "CREATE." behind the photo — letters drop in */}
            <span
              aria-hidden="true"
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 22px), calc(var(--my, 0) * 10px), 0)' }}
              className={`h-parallax absolute top-8 md:top-12 right-0 whitespace-nowrap select-none font-black leading-none tracking-[-0.04em] text-[24vw] lg:text-[13vw] xl:text-[190px] ${
                isDark ? 'text-white/10' : 'text-[#dcdcdc]'
              }`}
            >
              {'CREATE.'.split('').map((ch, i) => (
                <span key={i} className="ab-letter inline-block" style={{ ['--d' as string]: `${0.1 + i * 0.07}s`, ['--w' as string]: `${i * 0.18}s` } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>

            {/* Photo — mix-blend-multiply hides the white background in light mode */}
            <div className="ab-photo absolute bottom-0 top-[4%] left-1/2 w-full lg:w-[120%]" style={{ animationDelay: '.3s' }}>
              <div className="h-parallax relative w-full h-full" style={{ transform: 'translate3d(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -6px), 0)' }}>
              <div className="ab-breathe relative w-full h-full">
                <Image
                  src="/aicellewchair.png"
                  alt="Aicelle Rosales"
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className={`object-contain object-bottom grayscale ${isDark ? '' : 'mix-blend-multiply'}`}
                />
              </div>
              </div>
            </div>

            {/* twinkling sparkles around the photo */}
            <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none">
              {[
                { pos: 'left-[18%] top-[30%]', size: 14, color: 'text-[#c8316f]/60', delay: '0s' },
                { pos: 'right-[16%] top-[24%]', size: 10, color: 'text-[#c8316f]/60', delay: '1.2s' },
                { pos: 'left-[12%] top-[60%]', size: 9, color: 'text-[#c8316f]/60', delay: '2s' },
                { pos: 'right-[10%] top-[55%]', size: 13, color: 'text-[#c8316f]/60', delay: '.7s' },
              ].map((sp, i) => (
                <Sparkle key={i} size={sp.size} fill="currentColor" strokeWidth={0} className={`h-twinkle absolute ${sp.pos} ${sp.color}`} style={{ animationDelay: sp.delay }} />
              ))}
            </div>

            {/* Callout labels (desktop / tablet) — line draws in, dot pulses */}
            <div
              className="h-parallax hidden sm:block absolute inset-0 pointer-events-none text-[#c8316f] text-xs md:text-[13px] font-semibold uppercase tracking-wide leading-tight"
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * 10px), 0)' }}
            >
              {[
                { label: ['UX/UI', 'Design'], pos: 'left-[4%] top-[44%]', side: 'left' },
                { label: ['Web', 'Development'], pos: 'right-[2%] top-[38%]', side: 'right' },
                { label: ['Graphic', 'Design'], pos: 'left-0 top-[72%]', side: 'left' },
                { label: ['Video', 'Editing'], pos: 'right-[4%] top-[68%]', side: 'right' },
                { label: ['Content Planning', '& Copywriting'], pos: 'right-0 top-[88%]', side: 'right' },
              ].map((c, i) => {
                const d = 1 + i * 0.18
                return (
                  <div
                    key={c.label.join(' ')}
                    className={`ab-callout pointer-events-auto group/cl absolute flex items-center gap-1 cursor-default ${c.pos} ${c.side === 'right' ? 'flex-row-reverse' : ''}`}
                    style={{ ['--b' as string]: `${2 + i * 0.6}s` } as React.CSSProperties}
                  >
                    <span className="ab-fade transition-transform duration-300 group-hover/cl:scale-110" style={{ animationDelay: `${d + 0.35}s` }}>
                      {c.label[0]}
                      <br />
                      {c.label[1]}
                    </span>
                    <svg
                      width="48"
                      height="22"
                      viewBox="0 0 48 22"
                      aria-hidden="true"
                      className={`shrink-0 overflow-visible ${isDark ? 'text-gray-400' : 'text-gray-800'} ${c.side === 'right' ? '-scale-x-100' : ''}`}
                    >
                      <path className="ab-draw" style={{ animationDelay: `${d}s` }} d="M0 6 H26 L42 16" fill="none" stroke="currentColor" strokeWidth="1" pathLength={1} />
                      <circle className="ab-dot" style={{ animationDelay: `${d + 0.4}s` }} cx="44" cy="17" r="2.5" fill="none" stroke="currentColor" strokeWidth="1" />
                      <circle className="ab-ping" style={{ animationDelay: `${d + 0.8}s` }} cx="44" cy="17" r="2.5" fill="none" stroke="#c8316f" strokeWidth="1" />
                    </svg>
                  </div>
                )
              })}
            </div>

            {/* Mobile: skills as chips */}
            <div className="sm:hidden absolute left-0 right-0 top-[22%] flex flex-wrap justify-center gap-2 px-2 z-[1]">
              {['UX/UI Design', 'Web Development', 'Graphic Design', 'Video Editing', 'Content & Copywriting'].map((s, i) => (
                <span
                  key={s}
                  className={`ab-fade text-[10px] font-semibold uppercase tracking-wide text-[#c8316f] px-2.5 py-1 rounded-full border ${
                    isDark ? 'border-white/15 bg-white/5' : 'border-[#c8316f]/25 bg-white/80'
                  }`}
                  style={{ animationDelay: `${0.8 + i * 0.1}s` }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. WORK SECTION (Projects + Designs + Videos) ================= */}
      <section id="work" className="dm max-w-6xl mx-auto px-6 py-20 md:py-28">

        {/* Header */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end mb-12 md:mb-16">
          <Reveal direction="left" className="md:col-span-7">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[0.92] text-gray-900">
              Selected
              <br />
              <span className="text-[#c8316f]">work</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={150} className="md:col-span-5">
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
            Websites, app interfaces, brand visuals and video edits. Most projects open as
            Figma files, so you can see the full design.
          </p>
          </Reveal>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label="Type of work" className="flex items-end gap-x-6 sm:gap-x-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b border-gray-200 mb-10">
          {[
            { key: 'projects' as const, label: 'Projects', count: projects.length },
            { key: 'designs' as const, label: 'Designs', count: designs.length },
            { key: 'videos' as const, label: 'Videos', count: videos.length },
          ].map((tab) => {
            const isActive = workTab === tab.key
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => switchWorkTab(tab.key)}
                className={`relative shrink-0 whitespace-nowrap pb-4 text-xl sm:text-3xl font-bold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#c8316f] ${
                  isActive ? 'text-gray-900' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                {tab.label}
                <sup className={`work-tab-count ml-1 text-sm font-semibold tabular-nums ${isActive ? 'text-[#c8316f]' : 'text-gray-300'}`}>
                  {tab.count}
                </sup>
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-[#c8316f] origin-left transition-transform duration-500 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* ==================== PROJECTS ==================== */}
        {workTab === 'projects' && (
          <div key="projects" className="work-swap grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            {/* Category list (Advanced / Academic / Trial) */}
            <nav aria-label="Project categories" className="lg:col-span-3 min-w-0">
              <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 lg:pr-2 lg:sticky lg:top-28">
                {projectGroupList.map((group) => {
                  const isActive = activeProjectGroup === group
                  const count = projects.filter((p) => p.group === group).length
                  return (
                    <li key={group} className="shrink-0">
                      <button
                        onClick={() => {
                          setActiveProjectGroup(group)
                          setActiveCategory('All')
                        }}
                        className={`w-full flex items-baseline justify-between gap-6 whitespace-nowrap text-left px-4 py-2.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                          isActive ? 'bg-[#c8316f]/10 text-[#c8316f] font-semibold lg:translate-x-1.5' : 'text-gray-600 hover:bg-gray-50 lg:hover:translate-x-1'
                        } transition-all duration-300`}
                      >
                        <span>{projectGroupLabel[group]}</span>
                        <span className={`text-sm tabular-nums ${isActive ? 'text-[#c8316f]/60' : 'text-gray-400'}`}>{count}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Projects in the selected category */}
            <div className="lg:col-span-9 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <p key={activeProjectGroup} className="work-blurb text-gray-600 max-w-[55ch]">{projectGroupBlurbs[activeProjectGroup]}</p>

                {projectTypes.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {['All', ...projectTypes].map((type) => {
                      const isActive = activeCategory === type
                      return (
                        <button
                          key={type}
                          onClick={() => setActiveCategory(type)}
                          className={`px-3 py-1.5 rounded-full text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                            isActive ? 'bg-gray-900 text-white scale-105 shadow-md' : 'text-gray-500 hover:bg-gray-100'
                          } transition-all duration-300 active:scale-95`}
                        >
                          {type === 'All' ? 'All types' : projectTypePlural[type] ?? type}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Featured project (the one with a live site) */}
              {showFeatured && featuredProject && featuredProject.website && (() => {
                const { name, note } = splitProjectTitle(featuredProject.title)
                return (
                  <article key={`featured-${activeProjectGroup}`} className="work-card grid xl:grid-cols-12 gap-8 xl:gap-10 items-center mb-16 md:mb-20">
                    <a
                      href={featuredProject.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group xl:col-span-7 block relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#c8316f]/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8316f]/40"
                    >
                      <Image
                        src={featuredProject.image}
                        alt={`${name} preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </a>

                    <div className="xl:col-span-5">
                      <p className="text-sm font-semibold text-[#c8316f] mb-3">
                        Featured{note ? `, ${note.toLowerCase()}` : ''}
                      </p>
                      <h3 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-5">{name}</h3>
                      <p className="text-gray-600 leading-relaxed mb-7 max-w-[55ch]">{featuredProject.description}</p>

                      <dl className="grid grid-cols-3 gap-4 text-sm border-t border-gray-200 pt-5 mb-8">
                        <div>
                          <dt className="text-gray-400">Type</dt>
                          <dd className="font-medium text-gray-900 mt-0.5">{projectTypeLabel[featuredProject.category] ?? featuredProject.category}</dd>
                        </div>
                        <div>
                          <dt className="text-gray-400">Made with</dt>
                          <dd className="font-medium text-gray-900 mt-0.5">{featuredProject.tags[0]}</dd>
                        </div>
                        <div>
                          <dt className="text-gray-400">Status</dt>
                          <dd className="font-medium text-gray-900 mt-0.5 inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                            Live
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={featuredProject.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-[#c8316f] transition-colors duration-200"
                        >
                          Visit live site
                          <ArrowUpRight size={16} />
                        </a>
                        {featuredProject.figma && (
                          <a
                            href={featuredProject.figma}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gray-300 text-gray-900 text-sm font-semibold hover:border-gray-900 transition-colors duration-200"
                          >
                            Open Figma file
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })()}

              {/* Project grid */}
              <div key={`${activeProjectGroup}-${activeCategory}`} className="grid md:grid-cols-2 gap-x-8 gap-y-14 md:gap-y-16">
                {gridProjects.map((project, i) => {
                  const { name, note } = splitProjectTitle(project.title)
                  const href = project.website ?? project.link
                  const isLive = Boolean(project.website)
                  return (
                    <article key={project.title} className="work-card group" style={{ animationDelay: `${(showFeatured ? 120 : 0) + i * 90}ms` }}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${name}`}
                        className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#c8316f]/10 shadow-sm transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_50px_-20px_rgba(200,49,111,.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8316f]/40"
                      >
                        <Image
                          src={project.image}
                          alt={`${name} preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          {isLive ? 'Visit site' : 'Open in Figma'}
                          <ArrowUpRight size={15} />
                        </span>
                      </a>

                      <div className="mt-5 flex items-baseline justify-between gap-4">
                        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">
                          <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-[#c8316f] transition-colors">
                            {name}
                          </a>
                        </h3>
                        <span className="shrink-0 text-sm text-gray-400">
                          {note || projectTypeLabel[project.category] || project.category}
                        </span>
                      </div>
                      <p className="mt-2 text-[15px] text-gray-600 leading-relaxed line-clamp-2 max-w-[60ch]">
                        {project.description}
                      </p>
                    </article>
                  )
                })}
              </div>

              {filteredProjects.length === 0 && (
                <div className="rounded-3xl border-2 border-dashed border-gray-200 px-8 py-16 text-center">
                  <p className="text-xl font-bold text-gray-900">No projects here yet</p>
                  <p className="text-gray-500 mt-2">New work for this category will show up soon.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== DESIGNS ==================== */}
        {workTab === 'designs' && (
          <div key="designs" className="work-swap grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            {/* Category list */}
            <nav aria-label="Design categories" className="lg:col-span-3 min-w-0">
              <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 lg:pr-2 lg:sticky lg:top-28">
                {designCategoryList.map((category) => {
                  const isActive = currentDesignCategory === category
                  const count = designs.filter((d) => d.category === category).length
                  return (
                    <li key={category} className="shrink-0">
                      <button
                        onClick={() => {
                          setActiveDesignCategory(category)
                          setActiveSubFolder(null)
                        }}
                        className={`w-full flex items-baseline justify-between gap-6 whitespace-nowrap text-left px-4 py-2.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                          isActive ? 'bg-[#c8316f]/10 text-[#c8316f] font-semibold lg:translate-x-1.5' : 'text-gray-600 hover:bg-gray-50 lg:hover:translate-x-1'
                        } transition-all duration-300`}
                      >
                        <span>{designCategoryLabel[category] ?? category}</span>
                        <span className={`text-sm tabular-nums ${isActive ? 'text-[#c8316f]/60' : 'text-gray-400'}`}>{count}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Gallery */}
            <div className="lg:col-span-9 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <p key={currentDesignCategory} className="work-blurb text-gray-600 max-w-[55ch]">{designCategoryBlurbs[currentDesignCategory]}</p>

                {designSets.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {[null, ...designSets].map((set) => {
                      const isActive = activeSubFolder === set
                      return (
                        <button
                          key={set ?? 'all'}
                          onClick={() => setActiveSubFolder(set)}
                          className={`px-3 py-1.5 rounded-full text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                            isActive ? 'bg-gray-900 text-white scale-105 shadow-md' : 'text-gray-500 hover:bg-gray-100'
                          } transition-all duration-300 active:scale-95`}
                        >
                          {set ?? 'All sets'}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              <div key={`${currentDesignCategory}-${activeSubFolder ?? 'all'}`} className="columns-2 md:columns-3 gap-4">
                {designsShown.map((design, index) => (
                  <button
                    key={design.image}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${designCategoryLabel[currentDesignCategory] ?? currentDesignCategory} design ${index + 1}`}
                    style={{ animationDelay: `${Math.min(index, 14) * 55}ms` }}
                    className="work-card group relative mb-4 block w-full break-inside-avoid rounded-xl overflow-hidden bg-gray-100 transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8316f]/40"
                  >
                    <Image
                      src={design.image}
                      alt={`${designCategoryLabel[currentDesignCategory] ?? currentDesignCategory} design ${index + 1}`}
                      width={600}
                      height={600}
                      sizes="(max-width: 768px) 50vw, 300px"
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                      <span className="w-11 h-11 rounded-full bg-white/90 text-gray-900 grid place-items-center scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                        <Search size={18} />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== VIDEOS ==================== */}
        {workTab === 'videos' && (
          <div key="videos" className="work-swap">
            {videos.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-gray-200 px-8 py-16 md:py-20 text-center">
                <Film size={32} className="mx-auto text-[#c8316f]/60 mb-4" />
                <p className="text-xl font-bold text-gray-900">No video edits posted yet</p>
                <p className="text-gray-500 mt-2">Reels, ads and short-form edits will show up here soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                {/* Category list (only shows when videos have categories) */}
                {videoCategoryList.length > 0 && (
                  <nav aria-label="Video categories" className="lg:col-span-3 min-w-0">
                    <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 lg:pr-2 lg:sticky lg:top-28">
                      {[null, ...videoCategoryList].map((category) => {
                        const isActive = activeVideoCategory === category
                        const count = category ? videos.filter((v) => v.category === category).length : videos.length
                        return (
                          <li key={category ?? 'all'} className="shrink-0">
                            <button
                              onClick={() => {
                                setActiveVideoCategory(category)
                                setVideoFormat('all')
                                setSelectedVideoIndex(null)
                              }}
                              className={`w-full flex items-baseline justify-between gap-6 whitespace-nowrap text-left px-4 py-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                                isActive ? 'bg-[#c8316f]/10 text-[#c8316f] font-semibold lg:translate-x-1.5' : 'text-gray-600 hover:bg-gray-50 lg:hover:translate-x-1'
                              } transition-all duration-300`}
                            >
                              <span>{category ?? 'All videos'}</span>
                              <span className={`text-sm tabular-nums ${isActive ? 'text-[#c8316f]/60' : 'text-gray-400'}`}>{count}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>
                )}

                {/* Videos in the selected category */}
                <div className={`${videoCategoryList.length > 0 ? 'lg:col-span-9' : 'lg:col-span-12'} min-w-0`}>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                    <p key={activeVideoCategory ?? 'all'} className="work-blurb text-gray-600 max-w-[55ch]">
                      {(activeVideoCategory && videoCategoryBlurbs[activeVideoCategory]) ||
                        'Reels, promos and short-form edits. Hover to preview, click to watch.'}
                    </p>

                    {/* Mobile / Web switch */}
                    {mobileCount > 0 && webCount > 0 && (
                      <div role="group" aria-label="Video format" className="inline-flex p-1 rounded-full bg-gray-100">
                        {[
                          { key: 'all' as const, label: 'All', icon: null, count: videosInCategory.length },
                          { key: 'mobile' as const, label: 'Mobile', icon: Smartphone, count: mobileCount },
                          { key: 'web' as const, label: 'Web', icon: Monitor, count: webCount },
                        ].map((opt) => {
                          const isActive = videoFormat === opt.key
                          const Icon = opt.icon
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => {
                                setVideoFormat(opt.key)
                                setSelectedVideoIndex(null)
                              }}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8316f]/40 ${
                                isActive ? 'bg-[#c8316f] text-white shadow-md font-semibold' : 'text-gray-500 hover:text-gray-900'
                              }`}
                            >
                              {Icon && <Icon size={14} />}
                              {opt.label}
                              <span className={`text-xs tabular-nums ${isActive ? 'text-white/75' : 'text-gray-400'}`}>{opt.count}</span>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  <div key={`videos-${activeVideoCategory ?? 'all'}-${videoFormat}`} className="space-y-14">
                    {portraitVideos.length === 0 && landscapeVideos.length === 0 && (
                      <p className="rounded-3xl border-2 border-dashed border-gray-200 px-8 py-12 text-center text-gray-500">
                        No videos in this format yet.
                      </p>
                    )}

                    {/* Mobile (vertical 9:16) */}
                    {portraitVideos.length > 0 && (
                      <div>
                        {landscapeVideos.length > 0 && (
                          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500 mb-5">
                            <Smartphone size={15} className="text-[#c8316f]" />
                            Mobile
                            <span className="text-gray-400 font-normal normal-case tracking-normal">· 9:16 for Reels, TikTok, Shorts</span>
                          </h3>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
                          {portraitVideos.map((video, i) => (
                            <VideoCard
                              key={video.url + i}
                              video={video}
                              index={i}
                              onPlay={() => setSelectedVideoIndex(i)}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Web (horizontal 16:9) */}
                    {landscapeVideos.length > 0 && (
                      <div>
                        {portraitVideos.length > 0 && (
                          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500 mb-5">
                            <Monitor size={15} className="text-[#c8316f]" />
                            Web
                            <span className="text-gray-400 font-normal normal-case tracking-normal">· 16:9 for websites and YouTube</span>
                          </h3>
                        )}
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-12">
                          {landscapeVideos.map((video, i) => (
                            <VideoCard
                              key={video.url + i}
                              video={video}
                              index={portraitVideos.length + i}
                              onPlay={() => setSelectedVideoIndex(portraitVideos.length + i)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ================= 4. SKILLS SECTION (new compact design) ================= */}
      <SkillsSection groups={skillGroups} isDark={isDark} />

      {/* ================= 5. EXPERIENCE SECTION ================= */}
      <section id="experience" className={`dm py-20 md:py-32 transition-colors duration-500 ${isDark ? 'bg-[#111]' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6">

          {/* Section Header */}
          <Reveal direction="up" className="text-center max-w-2xl mx-auto mb-16 space-y-3 relative">
            <Sparkle
              size={18}
              fill="currentColor"
              className="hidden md:block absolute -top-2 left-[28%] text-[#c8316f]/60 animate-float"
            />
            <Sparkle
              size={14}
              fill="currentColor"
              className="hidden md:block absolute top-4 right-[28%] text-[#c8316f]/60 animate-float"
              style={{ animationDelay: '1s' }}
            />

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#c8316f] bg-[#c8316f]/10 px-3 py-1 rounded-full">
              <Briefcase size={12} />
              Experience
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
              My Experience
            </h2>

            <p className="text-gray-500 text-sm md:text-base">
              My professional experience in web development, UI/UX design,
              AI data annotation, and IT technical support.
            </p>
          </Reveal>

          {/* Experience Timeline */}
          <div className="max-w-4xl mx-auto">

            {/* ================= MALAMA ================= */}
            <Reveal direction="left" className="relative pl-8 md:pl-12 pb-10 border-l-2 border-[#c8316f]/25">
              <div className="absolute -left-[10px] top-0 w-5 h-5 rounded-full bg-[#c8316f] border-4 border-white shadow-sm">
                <span className="absolute inset-0 rounded-full bg-[#c8316f]/50 animate-ping opacity-75" />
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#c8316f]/25 transition-all duration-300">

                <div className="flex flex-col sm:flex-row gap-5">

                  <div className="w-16 h-16 shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center justify-center overflow-hidden hover:scale-110 hover:rotate-3 hover:shadow-md transition-all duration-300">
                    <Image
                      src="/malama-logo.png"
                      alt="Malama Co. logo"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">

                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Web Designer & Developer
                        </h3>

                        <p className="text-[#c8316f] font-semibold mt-1">
                          Malama Co. · Part-time
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full self-start">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                        </span>
                        {/* Auto-updates every month (July = month index 6) */}
                        Jul 2026 – Present · {monthsSince(2026, 6)}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      Australia · Remote
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                      <li>
                        Manage and maintain Wix websites for Australian clients,
                        ensuring responsive, user-friendly, and visually consistent
                        web experiences.
                      </li>

                      <li>
                        Design, build, and optimize service landing pages using Wix
                        Editor based on client and business requirements.
                      </li>

                      <li>
                        Organize and manage website structures, content, and page
                        layouts to improve usability and overall site performance.
                      </li>

                      <li>
                        Implement Wix CMS features, dynamic pages, collections, and
                        URL redirects to support scalable and well-structured websites.
                      </li>

                      <li>
                        Update website content, layouts, booking systems, and
                        interactive elements while maintaining brand consistency
                        across client websites.
                      </li>

                      <li>
                        Collaborate with the marketing team to develop and launch
                        new website features, pages, and digital experiences aligned
                        with campaign and business goals.
                      </li>

                      <li>
                        Apply responsive web design principles to ensure websites
                        deliver a seamless experience across desktop, tablet, and
                        mobile devices.
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {[
                        "Wix Website Builder",
                        "Responsive Web Design",
                        "Web Development",
                        "UI/UX Design",
                        "Wix CMS",
                        "Website Management",
                      ].map((skill, i) => (
                        <span
                          key={skill}
                          style={{ animationDelay: `${i * 60}ms` }}
                          className="px-3 py-1 bg-[#c8316f]/10 text-[#c8316f] text-xs font-semibold rounded-full hover:bg-[#c8316f]/15 hover:scale-105 transition-all duration-200 animate-fade-in"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </Reveal>


            {/* ================= OUTLIER ================= */}
            <Reveal direction="left" className="relative pl-8 md:pl-12 pb-10 border-l-2 border-[#c8316f]/25">
              <div className="absolute -left-[10px] top-0 w-5 h-5 rounded-full bg-[#c8316f] border-4 border-white shadow-sm hover:scale-125 transition-transform duration-300" />

              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#c8316f]/25 transition-all duration-300">

                <div className="flex flex-col sm:flex-row gap-5">

                  <div className="w-16 h-16 shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center justify-center overflow-hidden hover:scale-110 hover:rotate-3 hover:shadow-md transition-all duration-300">
                    <Image
                      src="/outlier-logo.png"
                      alt="Outlier logo"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">

                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          AI Training Data Contributor
                        </h3>

                        <p className="text-[#c8316f] font-semibold mt-1">
                          Outlier · Part-time
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full self-start">
                        May 2026 – Jul 2026 · 3 mos
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      Remote
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                      <li>
                        Contribute high-quality voice and video datasets used for AI
                        model training and evaluation.
                      </li>

                      <li>
                        Follow project guidelines to record, review, and submit data
                        while maintaining accuracy and quality standards.
                      </li>

                      <li>
                        Support the development of AI systems by providing diverse
                        and reliable training data.
                      </li>

                      <li>
                        Participate in AI data collection and validation projects,
                        ensuring compliance with project requirements and quality
                        assurance processes.
                      </li>

                      <li>
                        Collaborate with project teams and adapt to evolving AI
                        training workflows and data collection tasks.
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {[
                        "AI Training",
                        "Data Collection",
                        "Data Validation",
                        "Quality Assurance",
                        "Voice Data",
                        "Video Data",
                      ].map((skill, i) => (
                        <span
                          key={skill}
                          style={{ animationDelay: `${i * 60}ms` }}
                          className="px-3 py-1 bg-[#c8316f]/10 text-[#c8316f] text-xs font-semibold rounded-full hover:bg-[#c8316f]/15 hover:scale-105 transition-all duration-200 animate-fade-in"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </Reveal>


            {/* ================= TORRES TECHNOLOGY ================= */}
            <Reveal direction="left" className="relative pl-8 md:pl-12 pb-10 border-l-2 border-[#c8316f]/25">
              <div className="absolute -left-[10px] top-0 w-5 h-5 rounded-full bg-[#c8316f] border-4 border-white shadow-sm hover:scale-125 transition-transform duration-300" />

              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#c8316f]/25 transition-all duration-300">

                <div className="flex flex-col sm:flex-row gap-5">

                  <div className="w-16 h-16 shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center justify-center overflow-hidden hover:scale-110 hover:rotate-3 hover:shadow-md transition-all duration-300">
                    <Image
                      src="/torres-logo.png"
                      alt="Torres Technology Center Corp. logo"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">

                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Front-End Developer / IT Technical Support
                        </h3>

                        <p className="text-[#c8316f] font-semibold mt-1">
                          Torres Technology Center Corp. · Internship
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full self-start">
                        Feb 2026 – May 2026 · 4 mos
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      Calamba, Calabarzon, Philippines · On-site
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                      <li>
                        Assisted in the development and maintenance of responsive web
                        applications using HTML, CSS, JavaScript, and modern web
                        development practices.
                      </li>

                      <li>
                        Provided technical support to end-users by troubleshooting
                        hardware, software, network, and system-related issues.
                      </li>

                      <li>
                        Installed, configured, and maintained computer systems,
                        software applications, and peripheral devices.
                      </li>

                      <li>
                        Collaborated with team members to identify and resolve
                        technical problems, ensuring minimal downtime and improved
                        user experience.
                      </li>

                      <li>
                        Participated in testing, debugging, and optimizing web
                        applications to enhance performance and usability.
                      </li>

                      <li>
                        Documented technical procedures, support solutions, and system
                        configurations for future reference.
                      </li>

                      <li>
                        Gained hands-on experience in frontend development, technical
                        troubleshooting, customer support, and IT operations within a
                        professional work environment.
                      </li>
                    </ul>

                    <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-4 hover:bg-[#c8316f]/10 transition-colors duration-300">
                      <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                        <Image
                          src="/ojt-certificate.png"
                          alt="On-the-Job Training Certificate"
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          On-the-Job Training (OJT) Certificate
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Certificate of Completion for successfully completing my
                          On-the-Job Training as part of my Bachelor of Science in
                          Information Technology program.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {[
                        "Front-End Development",
                        "Technical Support",
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "IT Operations",
                      ].map((skill, i) => (
                        <span
                          key={skill}
                          style={{ animationDelay: `${i * 60}ms` }}
                          className="px-3 py-1 bg-[#c8316f]/10 text-[#c8316f] text-xs font-semibold rounded-full hover:bg-[#c8316f]/15 hover:scale-105 transition-all duration-200 animate-fade-in"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </Reveal>


            {/* ================= CROWDGEN PRO ================= */}
            <Reveal direction="left" className="relative pl-8 md:pl-12 border-l-2 border-transparent">
              <div className="absolute -left-[10px] top-0 w-5 h-5 rounded-full bg-[#c8316f] border-4 border-white shadow-sm hover:scale-125 transition-transform duration-300" />

              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#c8316f]/25 transition-all duration-300">

                <div className="flex flex-col sm:flex-row gap-5">

                  <div className="w-16 h-16 shrink-0 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center justify-center overflow-hidden hover:scale-110 hover:rotate-3 hover:shadow-md transition-all duration-300">
                    <Image
                      src="/crowdgen-logo.png"
                      alt="CrowdGen Pro logo"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">

                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Data Annotator / Data Labelling
                        </h3>

                        <p className="text-[#c8316f] font-semibold mt-1">
                          CrowdGen Pro · Part-time
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full self-start">
                        Sep 2025 – Nov 2025 · 3 mos
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      Remote
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                      <li>
                        Annotated and reviewed datasets for AI model training.
                      </li>

                      <li>
                        Ensured accuracy and compliance with project guidelines.
                      </li>

                      <li>
                        Performed quality checks and data validation.
                      </li>

                      <li>
                        Worked with image, text, and AI-related annotation tasks.
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {[
                        "Data Annotation",
                        "Data Labeling",
                        "AI Data",
                        "Quality Control",
                      ].map((skill, i) => (
                        <span
                          key={skill}
                          style={{ animationDelay: `${i * 60}ms` }}
                          className="px-3 py-1 bg-[#c8316f]/10 text-[#c8316f] text-xs font-semibold rounded-full hover:bg-[#c8316f]/15 hover:scale-105 transition-all duration-200 animate-fade-in"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ================= 6. CERTIFICATES SECTION ================= */}
      <section id="certificates" className={`dm py-20 md:py-32 relative overflow-hidden transition-colors duration-500 ${isDark ? 'bg-gradient-to-b from-[#141414] via-[#1a1116] to-[#111]' : 'bg-[#fbf8f7]'}`}>
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#c8316f]/10 rounded-full blur-3xl -z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#c8316f]/10 rounded-full blur-3xl -z-0" />

        <div className="max-w-6xl mx-auto px-6 relative">
          <Reveal direction="up" className="text-center mb-12 relative">
            <Sparkle
              size={16}
              fill="currentColor"
              className="hidden md:block absolute -top-1 left-[34%] text-[#c8316f]/60 animate-float"
            />
            <Star
              size={14}
              fill="currentColor"
              className="hidden md:block absolute top-3 right-[34%] text-[#c8316f]/60 animate-[spin_8s_linear_infinite]"
            />

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#c8316f] bg-[#c8316f]/10 px-3 py-1 rounded-full mb-4">
              <GraduationCap size={12} />
              Achievements
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
              Certifications & Achievements
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, i) => (
              <div
                key={cert.title}
                style={{ animationDelay: `${i * 100}ms` }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-[#c8316f]/25 transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer animate-slide-in-up relative"
                onClick={() => setSelectedCert(cert)}
              >
                {/* Corner ribbon accent */}
                <div className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <Award size={14} className="text-[#c8316f]/60 group-hover:text-[#c8316f] transition-colors" />
                </div>

                {/* Certificate BADGE Display */}
                <div className="aspect-[4/3] w-full relative bg-gray-50 flex items-center justify-center border-b border-gray-100 p-8 overflow-hidden">
                  {/* Soft glow pulse behind the badge */}
                  <div className="absolute w-24 h-24 rounded-full bg-[#c8316f]/10 blur-2xl animate-glow" />

                  <div className="relative w-full h-full transform group-hover:scale-110 transition-transform duration-500 animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                    <Image
                      src={cert.badge}
                      alt={`${cert.title} badge`}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Shine sweep on hover */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -inset-y-8 -left-1/2 w-1/4 bg-white/40 rotate-12 -translate-x-[200%] group-hover:translate-x-[600%] transition-transform duration-[1100ms] ease-out" />
                  </div>

                  <div className="absolute inset-0 bg-[#c8316f]/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <span className="bg-white/90 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow flex items-center gap-1 scale-90 group-hover:scale-100 transition-transform duration-300">
                      View Certificate <ExternalLink size={12} />
                    </span>
                  </div>
                </div>

                {/* Info Text block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#c8316f] bg-[#c8316f]/10 px-2 py-0.5 rounded group-hover:bg-[#c8316f]/15 transition-colors duration-300">
                        {cert.issuer}
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium">{cert.issueDate}</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-[#c8316f] transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-xs font-semibold text-gray-500 group-hover:text-[#c8316f] transition-colors">
                    <span className="inline-flex items-center gap-1">
                      Enlarge Document
                      <ExternalLink size={10} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </span>
                    <Award size={14} className="text-gray-400 group-hover:text-[#c8316f] group-hover:scale-110 transition-all duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Lightbox */}
      {lightboxIndex !== null && designsShown[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Design preview"
          className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center px-4 py-16 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close preview"
          >
            <X size={22} />
          </button>

          {designsShown.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((i) => (i === null ? i : (i - 1 + designsShown.length) % designsShown.length))
              }}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
              aria-label="Previous design"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="relative w-full max-w-5xl h-full" onClick={(e) => e.stopPropagation()}>
            <Image
              key={designsShown[lightboxIndex].image}
              src={designsShown[lightboxIndex].image}
              alt={`${designCategoryLabel[currentDesignCategory] ?? currentDesignCategory} design ${lightboxIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {designsShown.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((i) => (i === null ? i : (i + 1) % designsShown.length))
              }}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
              aria-label="Next design"
            >
              <ChevronRight size={24} />
            </button>
          )}

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-white/70 tabular-nums">
            {lightboxIndex + 1} / {designsShown.length}
          </p>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          className="fixed inset-0 bg-black/85 z-[70] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedVideoIndex(null)}
        >
          {videoPlayOrder.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToVideo(-1)
                }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Previous video"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToVideo(1)
                }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Next video"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            key={selectedVideo.url}
            className={`relative w-full animate-slide-in-up ${
              selectedVideo.orientation === 'portrait' ? 'max-w-sm' : 'max-w-4xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 text-white">
              <div className="min-w-0 pr-4">
                <h3 className="font-bold text-base sm:text-lg truncate">{selectedVideo.title}</h3>
                {videoPlayOrder.length > 1 && (
                  <p className="text-xs text-white/60 tabular-nums">
                    {(selectedVideoIndex ?? 0) + 1} / {videoPlayOrder.length}
                    {selectedVideo.category ? ` · ${selectedVideo.category}` : ''}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedVideoIndex(null)}
                className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 hover:rotate-90 flex items-center justify-center transition-all duration-300"
                aria-label="Close video"
              >
                <X size={20} />
              </button>
            </div>

            <div
              className={`relative w-full rounded-2xl overflow-hidden bg-black shadow-2xl ${
                selectedVideo.orientation === 'portrait' ? 'aspect-[9/16] max-h-[80vh] mx-auto' : 'aspect-video'
              }`}
            >
              {selectedVideo.source === 'file' ? (
                <video src={selectedVideo.url} controls autoPlay playsInline className="absolute inset-0 w-full h-full object-contain" />
              ) : (
                <iframe
                  src={getVideoEmbedUrl(selectedVideo)}
                  title={selectedVideo.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal View */}
      {selectedCert && (
        <div
          className="dm fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden flex flex-col shadow-2xl max-h-[90vh] animate-slide-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <div>
                <h3 className="text-xl font-bold text-gray-900 inline-flex items-center gap-2">
                  {selectedCert.title}
                  <Award size={16} className="text-[#c8316f]/60 animate-pulse" />
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Issued by {selectedCert.issuer} • {selectedCert.issueDate}</p>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-gray-400 hover:text-gray-600 hover:rotate-90 p-1 rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50 flex items-center justify-center min-h-[300px]">
              <div className="relative w-full h-full max-h-[60vh] aspect-[4/3]">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="border-t border-gray-100 p-4 flex gap-3 justify-end bg-white">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 text-sm bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
              <a
                href={selectedCert.image}
                download
                className="px-5 py-2 text-sm bg-[#c8316f] text-white rounded-xl font-semibold hover:bg-[#c8316f] hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
              >
                <Download size={16} />
                Download
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Contact Banner */}
      <Reveal as="section" direction="up" className="relative overflow-hidden bg-[#c8316f] py-20 md:py-28">
        {/* Floating decorative sparkles, hearts, and stars */}
        <Heart size={22} fill="currentColor" className="absolute top-8 left-[8%] text-white/20 animate-float" style={{ animationDelay: '0.2s' }} />
        <Sparkle size={18} fill="currentColor" className="absolute top-16 left-[18%] text-white/25 animate-float" style={{ animationDelay: '1.1s' }} />
        <Star size={16} fill="currentColor" className="absolute bottom-10 left-[12%] text-white/20 animate-[spin_9s_linear_infinite]" />
        <Heart size={16} fill="currentColor" className="absolute bottom-16 left-[24%] text-white/25 animate-float" style={{ animationDelay: '1.8s' }} />

        <Sparkles size={26} className="absolute top-10 right-[10%] text-white/20 animate-float" style={{ animationDelay: '0.6s' }} />
        <Heart size={20} fill="currentColor" className="absolute bottom-12 right-[8%] text-white/25 animate-float" style={{ animationDelay: '1.4s' }} />
        <Star size={14} fill="currentColor" className="absolute top-20 right-[22%] text-white/20 animate-[spin_7s_linear_infinite]" />
        <Sparkle size={14} fill="currentColor" className="absolute bottom-8 right-[28%] text-white/25 animate-float" style={{ animationDelay: '2.2s' }} />

        <Heart size={12} fill="currentColor" className="hidden md:block absolute top-1/2 left-[4%] text-white/15 animate-float" style={{ animationDelay: '0.9s' }} />
        <Sparkle size={12} fill="currentColor" className="hidden md:block absolute top-1/2 right-[4%] text-white/15 animate-float" style={{ animationDelay: '1.6s' }} />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight inline-flex items-center gap-3 flex-wrap justify-center">
            Let&apos;s Create Something Amazing
            <Heart size={28} fill="currentColor" className="text-white/80 animate-pulse" />
          </h2>
          <p className="text-lg text-white/90 max-w-xl mx-auto">
            I&apos;m always open to discussing web development initiatives, UI/UX design opportunities, or collaborative projects.
          </p>
          <div className="relative inline-block">
            {/* Glowing pulse ring behind the button */}
            <span className="absolute inset-0 rounded-full bg-white/40 blur-md animate-glow" />
            <a
              href="mailto:aicellerosales08@gmail.com?subject=Project%20Inquiry%20-%20UI/UX%20%26%20Frontend&body=Hi%20Aicelle,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20with%20you."
              className="relative px-8 py-4 bg-white text-[#c8316f] rounded-full font-bold hover:bg-gray-50 hover:scale-105 active:scale-90 transition-all duration-300 inline-flex items-center gap-2 shadow-lg group"
            >
              Get In Touch
              <Mail size={18} className="group-hover:-rotate-12 group-hover:scale-110 transition-transform duration-300" />
              <Sparkle size={14} fill="currentColor" className="absolute -top-1 -right-1 text-[#c8316f]/60 animate-pulse" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gray-900 text-white py-12 border-t border-gray-800">
        <Sparkle size={16} fill="currentColor" className="absolute top-6 left-[6%] text-[#c8316f]/40 animate-float" style={{ animationDelay: '0.3s' }} />
        <Star size={14} fill="currentColor" className="absolute top-10 left-[20%] text-[#c8316f]/30 animate-[spin_8s_linear_infinite]" />
        <Heart size={14} fill="currentColor" className="absolute bottom-10 left-[14%] text-[#c8316f]/30 animate-float" style={{ animationDelay: '1.2s' }} />
        <Sparkles size={20} className="absolute top-8 right-[8%] text-[#c8316f]/40 animate-float" style={{ animationDelay: '0.8s' }} />
        <Star size={12} fill="currentColor" className="absolute bottom-14 right-[18%] text-[#c8316f]/30 animate-[spin_10s_linear_infinite]" />
        <Sparkle size={12} fill="currentColor" className="hidden md:block absolute bottom-6 right-[35%] text-[#c8316f]/30 animate-float" style={{ animationDelay: '1.8s' }} />
        <Heart size={10} fill="currentColor" className="hidden md:block absolute top-1/2 left-[45%] text-[#c8316f]/20 animate-float" style={{ animationDelay: '2.4s' }} />

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="font-bold text-lg mb-1 text-[#c8316f] inline-block">
                Aicelle Rosales
              </p>
              <p className="text-gray-400 text-sm">UI/UX · Web Dev · Creative Design</p>
            </div>
            <div>
              <p className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-3">Links</p>
              <ul className="space-y-2 text-sm text-gray-400">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleScrollTo(e, link.href)}
                      className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-3">Connect</p>
              <div className="flex gap-3">
                {socialLinks.map((social) =>
                  (social as any).isDiscord ? (
                    <button
                      key={social.name}
                      type="button"
                      onClick={handleCopyDiscord}
                      className="relative p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white hover:bg-[#c8316f] hover:-translate-y-1 active:scale-90 transition-all duration-300 flex items-center justify-center"
                      title={copiedDiscord ? 'Copied!' : `Discord: ${DISCORD_USERNAME} (click to copy)`}
                    >
                      {copiedDiscord ? <Check size={20} className="text-green-400" /> : social.icon}
                      {copiedDiscord && (
                        <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#c8316f] text-white text-[10px] font-semibold px-2 py-1 rounded-md animate-fade-in">
                          Copied!
                        </span>
                      )}
                    </button>
                  ) : (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white hover:bg-[#c8316f] hover:-translate-y-1 active:scale-90 transition-all duration-300 flex items-center justify-center"
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs space-y-1">
            <p>© {new Date().getFullYear()} Aicelle Rosales. All rights reserved.</p>
            <p className="inline-flex items-center gap-1 justify-center">
              Designed with <Heart size={11} fill="currentColor" className="text-[#c8316f]/60 animate-pulse" /> in the Philippines
            </p>
          </div>
        </div>
      </footer>

      <WelcomeGate />
      <ChatWidget />
    </div>
  )
}
