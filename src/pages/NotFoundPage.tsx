import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" />
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-24 text-center bg-obsidian bg-obsidian-radial">
        <span className="font-display text-7xl sm:text-9xl font-bold text-gradient-flame">
          404
        </span>
        <h1 className="mt-4 font-display text-2xl sm:text-4xl font-bold text-ivory">
          Looks like you wandered off the guest list.
        </h1>
        <p className="mt-3 max-w-md text-sm sm:text-base text-muted">
          The page you are looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back to the main experience.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-flame-gradient px-7 py-3.5 text-sm font-semibold text-obsidian shadow-glow-sm hover:brightness-110 transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </section>
    </>
  )
}
