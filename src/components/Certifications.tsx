"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  FileText,
  X,
} from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { SectionHeading, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export function Certifications() {
  const [selected, setSelected] = useState<CertificationItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <section
        id="certifications"
        className="flex min-h-screen w-full flex-col justify-center border-b border-border-subtle bg-surface/40 py-20"
      >
        <div className="w-full px-6 lg:px-20">
          <SectionHeading
            index="08"
            eyebrow="Certifications"
            title="Verified learning & internship credentials"
            description="Click View Certificate to inspect uploaded PDF or image credentials in an inline viewer."
          />

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {CERTIFICATIONS.map((cert) => (
              <StaggerItem key={cert.id} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-lg border border-border-subtle bg-surface-elevated p-6 transition-all duration-200 hover:border-border-strong hover:shadow-[0_6px_24px_rgba(0,0,0,0.04)] dark:hover:shadow-[0_6px_24px_rgba(0,0,0,0.22)]">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-surface text-accent transition-colors group-hover:border-accent-border group-hover:bg-accent-soft">
                        <FileBadge2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                        {cert.fileUrl ? cert.fileType : "File Pending"}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-ink">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-base font-semibold text-accent-ink">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 font-mono text-sm text-ink-muted">
                      {cert.dateLabel}: {cert.dateValue}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(cert)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Accessible Certificate Modal Viewer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 14, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="text-base font-semibold text-ink sm:text-lg"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {selected.issuer} · {selected.dateLabel}: {selected.dateValue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate viewer"
                  className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-auto bg-surface/60 p-6">
                {selected.fileUrl && selected.fileType === "pdf" ? (
                  <iframe
                    src={selected.fileUrl}
                    title={selected.title}
                    className="h-[60vh] w-full rounded-md border border-border-subtle bg-white"
                  />
                ) : selected.fileUrl && selected.fileType === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.fileUrl}
                    alt={selected.title}
                    className="mx-auto max-h-[60vh] rounded-md border border-border-subtle object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface-elevated px-6 py-14 text-center">
                    <FileText
                      className="h-10 w-10 text-ink-muted"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-sm font-medium text-ink">
                      Actual certificate file not uploaded yet
                    </p>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-secondary">
                      No placeholder image is shown here. Place the authentic PDF
                      or image certificate inside{" "}
                      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-ink">
                        public/certificates/
                      </code>{" "}
                      and set <code className="font-mono">fileUrl</code> and{" "}
                      <code className="font-mono">fileType</code> in{" "}
                      <code className="font-mono">src/data/portfolio.ts</code>.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border-subtle px-6 py-3.5">
                {selected.fileUrl && (
                  <>
                    <a
                      href={selected.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Original</span>
                    </a>
                    <a
                      href={selected.fileUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-colors hover:bg-accent hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-md border border-border-subtle px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
