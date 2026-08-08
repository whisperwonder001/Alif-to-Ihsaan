export interface QuoteBannerProps {
  arabic?: string;
  translation: string;
  source: string;
}

/**
 * QuoteBanner
 * ---------------------------------------------------------------
 * Full-width emerald band for a Qur'an verse or hadith — the
 * "Qur'an Verse" homepage section. `arabic` is optional so the same
 * component works for an English-only quote elsewhere; when
 * present it renders right-to-left in Noto Naskh Arabic per the
 * MBS typography spec.
 */
function QuoteBanner({ arabic, translation, source }: QuoteBannerProps) {
  return (
    <section className="section-spacing bg-primary text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        {arabic ? (
          <p dir="rtl" className="font-arabic text-h2 leading-relaxed">
            {arabic}
          </p>
        ) : null}
        <p className="text-h4 font-normal text-white/90">&ldquo;{translation}&rdquo;</p>
        <p className="text-small tracking-[0.1em] text-white/70 uppercase">{source}</p>
      </div>
    </section>
  );
}

export { QuoteBanner };
