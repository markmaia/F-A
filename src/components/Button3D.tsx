import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import React from 'react'

type Variant = 'gold' | 'navy' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface Button3DProps {
  children: React.ReactNode
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  onClick?: () => void
  className?: string
}

const variants: Record<Variant, string> = {
  gold: 'bg-gradient-to-b from-[#D9B978] to-[#C6A15B] text-[#142D4E] shadow-[0_6px_0_#a8843a,0_10px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_0_#a8843a,0_14px_28px_rgba(0,0,0,0.22)]',
  navy: 'bg-gradient-to-b from-[#1E3C63] to-[#142D4E] text-[#F7F5F0] shadow-[0_6px_0_#0d1f36,0_10px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_0_#0d1f36,0_14px_28px_rgba(0,0,0,0.3)]',
  outline: 'bg-transparent text-[#142D4E] border-2 border-[#C6A15B] shadow-[0_4px_0_rgba(198,161,91,0.4)] hover:shadow-[0_6px_0_rgba(198,161,91,0.5)]',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button3D({
  children, variant = 'gold', size = 'md', to, href, onClick, className = ''
}: Button3DProps) {
  const base = `relative inline-flex items-center justify-center font-semibold tracking-wide
    rounded-md transition-all duration-200 ease-out select-none
    active:translate-y-[4px] active:shadow-[0_2px_0_#a8843a,0_4px_8px_rgba(0,0,0,0.2)]
    ${variants[variant]} ${sizes[size]} ${className}`

  const motionProps: any = {
    whileHover: { y: -2, scale: 1.015 },
    whileTap: { y: 3, scale: 0.985 },
    transition: { type: 'spring', stiffness: 400, damping: 22 },
  }

  if (to) return (
    <motion.div {...motionProps} className="inline-block">
      <Link to={to} className={base}>{children}</Link>
    </motion.div>
  )
  if (href) return (
    <motion.div {...motionProps} className="inline-block">
      <a href={href} className={base} target="_blank" rel="noreferrer">{children}</a>
    </motion.div>
  )
  return (
    <motion.button {...motionProps} onClick={onClick} className={base}>{children}</motion.button>
  )
}