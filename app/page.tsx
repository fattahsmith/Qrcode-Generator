'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ModeToggle } from '@/components/mode-toggle'
import { motion } from 'framer-motion'

export default function HeroPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black dark:bg-neutral-950 dark:text-white">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <Image
            src="/img/Group 1.png"
            alt="Smith create."
            width={100}
            height={28}
            priority
          />
        </div>
        <ModeToggle />
      </header>

      {/* Hero */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-24 pt-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            QR Code Generator
          </h1>
          <p className="mt-4 text-lg text-black/70 dark:text-white/70">
            Tempelkan URL-mu, klik generate, dan dapatkan QR Code dalam hitungan detik.
            Cocok untuk undangan, link bio, menu resto, dan kebutuhan harian lainnya.
          </p>

          <div className="mt-8 flex justify-center gap-4 md:justify-start">
            <Button
              asChild
              className="h-12 rounded-full border border-black/30 px-8 text-base font-semibold shadow-sm hover:border-black hover:shadow dark:border-white/30 dark:hover:border-white"
              variant="outline"
            >
              <Link href="/generate">Mulai Buat QR Code</Link>
            </Button>
            <Button
              asChild
              className="h-12 rounded-full px-8 text-base font-semibold"
            >
              
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex justify-center md:justify-end"
        >
          <Image
            src="/img/qrcode (1).png"
            alt="QR Illustration"
            width={520}
            height={420}
            className="rounded-2xl shadow-lg ring-1 ring-black/10 dark:ring-white/10"
            priority
          />
        </motion.div>
      </main>

      {/* Simple features section */}
      <section
        id="features"
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-3"
      >
        {[
          ['Mudah', 'Cukup paste URL lalu klik generate.'],
          ['Cepat', 'QR Code siap dalam hitungan detik.'],
          ['Gratis', 'Tidak perlu login atau langganan.'],
        ].map(([title, desc]) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-black/10 p-6 shadow-sm dark:border-white/10"
          >
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70">{desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  )
}
