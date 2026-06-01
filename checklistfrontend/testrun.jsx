import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CATALOGUE } from '../data/services'

const WA_LINK = 'https://wa.me/919480002343?text=Hi%20Tayseer%20Labs%2C%20I%20have%20a%20custom%20requirement%20I%27d%20like%20to%20discuss.'

function WhatsAppIcon() {
    return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    )
}

/* ── Modal overlay ─────────────────────────────────────────── */
function ServiceModal({ category, onClose }) {
    const isIndigo = category.accent === 'indigo'
    const accentText = isIndigo ? 'text-indigo' : 'text-emerald'
    const accentBg = isIndigo ? 'bg-indigo/10' : 'bg-emerald/10'
    const accentBorder = isIndigo ? 'border-indigo/20' : 'border-emerald/20'
    const dotColor = isIndigo ? 'bg-indigo/50' : 'bg-emerald/50'

    // Close on Escape key
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', onKey)
        document.body.style.overflow = 'hidden'
        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = ''
        }
    }, [onClose])

    return (
        <AnimatePresence>
            {/* Backdrop */}
            <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            >
                {/* Modal box — stop click propagation so clicking inside doesn't close */}
                <motion.div
                    key="modal"
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 16 }}
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-2xl max-h-[80vh] flex flex-col bg-surface-raised border border-border-subtle rounded-2xl overflow-hidden shadow-2xl"
                >
                    {/* Header */}
                    <div className={`flex items-start justify-between gap-4 px-8 py-6 border-b ${accentBorder}`}>
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl ${accentBg} border ${accentBorder} flex items-center justify-center ${accentText} shrink-0`}>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-text-primary leading-snug">{category.title}</h2>
                                <p className={`text-xs mt-0.5 ${accentText}`}>{category.items.length} services available</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-overlay transition-colors"
                            aria-label="Close"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Scrollable service list */}
                    <div className="overflow-y-auto px-8 py-6 flex-1">
                        <div className="flex flex-wrap gap-2.5">
                            {category.items.map((item) => (
                                <a
                                    key={item}
                                    href={`https://wa.me/919480002343?text=${encodeURIComponent(`Hi Tayseer Labs, I need help with: ${item}. Can we discuss this further?`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-surface-overlay border border-border-subtle text-text-secondary hover:text-emerald hover:border-emerald/40 hover:bg-emerald/5 transition-colors cursor-pointer`}
                                >
                                    <span className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className={`px-8 py-5 border-t ${accentBorder} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
                        <p className="text-sm text-text-muted">Interested in one of these? Let's talk.</p>
                        <a
                            href={`https://wa.me/919480002343?text=Hi%20Tayseer%20Labs%2C%20I%27m%20interested%20in%20${encodeURIComponent(category.title)}.%20Can%20we%20discuss%20further%3F`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-emerald/10 border border-emerald/20 text-emerald text-sm font-medium hover:bg-emerald/15 transition-colors"
                        >
                            <WhatsAppIcon />
                            Discuss on WhatsApp
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}

/* ── Catalogue card (click → opens modal) ──────────────────── */
function CatalogueCard({ category, onClick }) {
    const isIndigo = category.accent === 'indigo'
    const accentText = isIndigo ? 'text-indigo' : 'text-emerald'
    const accentBg = isIndigo ? 'bg-indigo/10' : 'bg-emerald/10'
    const accentBorder = isIndigo ? 'border-indigo/20' : 'border-emerald/20'

    return (
        <button
            onClick={onClick}
            className={`w-full text-left rounded-2xl border ${accentBorder} bg-surface-raised p-6 hover:bg-surface-overlay hover:border-border-muted transition-all duration-200 group cursor-pointer`}
        >
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${accentBg} border ${accentBorder} flex items-center justify-center ${accentText} shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                    </svg>
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-text-primary leading-snug">{category.title}</h3>
                    <p className={`text-xs mt-1 ${accentText}`}>{category.items.length} services</p>
                </div>
                <svg className={`w-4 h-4 ${accentText} opacity-0 group-hover:opacity-100 transition-opacity shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
            </div>
        </button>
    )
}

/* ── Not-found state ───────────────────────────────────────── */
function NotFound({ query }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center py-24 px-6"
        >
            <div className="w-14 h-14 rounded-2xl bg-surface-raised border border-border-subtle flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
                We don't currently list <span className="text-indigo">"{query}"</span>
            </h3>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed mb-8">
                That doesn't mean we can't help. We take on custom requirements — let's discuss it directly.
            </p>
            <a
                href={`https://wa.me/919480002343?text=Hi%20Tayseer%20Labs%2C%20I%27m%20looking%20for%20help%20with%3A%20${encodeURIComponent(query)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-emerald/10 border border-emerald/20 text-emerald text-sm font-medium hover:bg-emerald/15 transition-colors"
            >
                <WhatsAppIcon />
                Discuss on WhatsApp
            </a>
        </motion.div>
    )
}

/* ── Page ──────────────────────────────────────────────────── */
export default function ServicesPage() {
    const [query, setQuery] = useState('')
    const [active, setActive] = useState(null) // the category object currently open in modal

    const filtered = useMemo(() => {
        if (!query.trim()) return CATALOGUE
        const q = query.toLowerCase()
        return CATALOGUE.filter(cat =>
            cat.title.toLowerCase().includes(q) ||
            cat.items.some(i => i.toLowerCase().includes(q))
        )
    }, [query])

    const noResults = query.trim().length > 0 && filtered.length === 0

    return (
        <>
            {/* Page header */}
            <section className="pt-32 pb-14 md:pt-40 md:pb-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-10">
                    <span className="text-xs font-medium text-indigo tracking-widest uppercase">Services</span>
                    <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                        Everything we build
                        <br />
                        <span className="text-text-secondary">for your business.</span>
                    </h1>
                    <p className="mt-5 text-lg text-text-secondary max-w-2xl leading-relaxed">
                        Browse our full service catalogue. Click any category to see all the services inside.
                    </p>

                    {/* Search */}
                    <div className="mt-8 relative max-w-xl">
                        <svg className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            type="text"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Search a service, e.g. chatbot, RAG, CRM..."
                            className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-surface-raised border border-border-subtle text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-indigo/40 transition-colors"
                        />
                        {query && (
                            <button onClick={() => setQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                    {query.trim() && !noResults && (
                        <p className="mt-3 text-xs text-text-muted">
                            Found in <span className="text-text-secondary">{filtered.length}</span> {filtered.length === 1 ? 'category' : 'categories'}
                        </p>
                    )}
                </div>
            </section>

            {/* Catalogue grid */}
            <section className="pb-24 md:pb-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-10">
                    {noResults ? (
                        <NotFound query={query} />
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map(cat => (
                                <CatalogueCard
                                    key={cat.id}
                                    category={cat}
                                    onClick={() => setActive(cat)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="border-t border-border-subtle">
                <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">Need something custom?</h2>
                        <p className="mt-2 text-text-secondary text-sm max-w-md">
                            Our catalogue covers most use cases but every business is different. Let's talk.
                        </p>
                    </div>
                    <a
                        href={WA_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-emerald/10 border border-emerald/20 text-emerald text-sm font-medium hover:bg-emerald/15 transition-colors"
                    >
                        <WhatsAppIcon />
                        Chat on WhatsApp
                    </a>
                </div>
            </section>

            {/* Modal — rendered outside the grid via portal-like AnimatePresence at root */}
            <AnimatePresence>
                {active && (
                    <ServiceModal key={active.id} category={active} onClose={() => setActive(null)} />
                )}
            </AnimatePresence>
        </>
    )
}
