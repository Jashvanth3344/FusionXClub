import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

interface AccordionItem {
  id?: string
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: AccordionItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-charcoal/80 px-5 sm:px-8">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const panelId = `faq-panel-${item.id || idx}`
        const buttonId = `faq-btn-${item.id || idx}`

        return (
          <div key={item.id || idx} className="py-5 sm:py-6">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className="flex w-full items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-flame rounded-lg"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-ivory transition-colors hover:text-amber">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? 'border-flame bg-flame text-obsidian'
                    : 'border-white/15 bg-surface text-ivory'
                }`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-sm sm:text-base leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
