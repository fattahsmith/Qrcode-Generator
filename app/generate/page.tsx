'use client'

import Image from 'next/image'
import { useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as QRCode from 'qrcode'
import Link from 'next/link'
import { motion } from 'framer-motion'

import {
  Form, FormField, FormItem, FormLabel, FormControl, FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ModeToggle } from '@/components/mode-toggle'

const formSchema = z.object({
  url: z.string().url({ message: 'Masukkan URL yang valid' }),
})

const SIZE = 512

export default function GeneratePage() {
  const [qrData, setQrData] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { url: '' },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true)
      const dataUrl = await QRCode.toDataURL(values.url, { width: SIZE })
      setQrData(dataUrl)
    } finally {
      setIsLoading(false)
    }
  }

  function downloadPng() {
    if (!qrData) return
    const link = document.createElement('a')
    link.href = qrData
    link.download = 'qrcode.png'
    link.click()
  }

  async function copyImageToClipboard() {
    if (!qrData) return
    const res = await fetch(qrData)
    const blob = await res.blob()
    await navigator.clipboard.write([
      new window.ClipboardItem({ [blob.type]: blob }),
    ])
  }

  return (
    <div className="min-h-screen w-full bg-white text-black dark:bg-neutral-950 dark:text-white">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image src="/img/Group 1.png" alt="Smith create." width={100} height={28} />
          </Link>
        </div>
        <ModeToggle />
      </header>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6"
      >
        <h1 className="mb-8 text-center text-3xl font-extrabold tracking-tight md:text-4xl">
          Buat Qr Code Mu!
        </h1>
      </motion.div>

      {/* Form + Illustration */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-24 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">URL</FormLabel>
                    <FormControl>
                      <Input
                        type="url"
                        inputMode="url"
                        placeholder="https://example.com"
                        className="h-16 rounded-full border border-black/20 px-8 text-lg shadow-sm focus-visible:ring-black/40 dark:border-white/20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 rounded-full border border-black/30 px-8 text-base font-semibold shadow-sm hover:border-black hover:shadow focus-visible:ring-black/40 dark:border-white/30 dark:hover:border-white"
                  variant="outline"
                >
                  {isLoading ? 'Generating…' : 'Generate Qr Code'}
                </Button>

                {qrData && (
                  <>
                    <Button
                      type="button"
                      onClick={downloadPng}
                      className="h-12 rounded-full px-6 text-base font-semibold"
                    >
                      Download PNG
                    </Button>
                    <Button
                      type="button"
                      onClick={copyImageToClipboard}
                      variant="secondary"
                      className="h-12 rounded-full px-6 text-base font-semibold"
                    >
                      Copy Image
                    </Button>
                  </>
                )}
              </div>
            </form>
          </Form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-start justify-center md:justify-end"
        >
         
        </motion.div>
      </main>

      {/* Preview QR */}
      {qrData && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-24"
        >
          <Image
            src={qrData}
            alt="Generated QR Code"
            width={SIZE}
            height={SIZE}
            className="rounded-xl border border-black/10 shadow-sm dark:border-white/10"
            priority
          />
        </motion.div>
      )}
    </div>
  )
}
