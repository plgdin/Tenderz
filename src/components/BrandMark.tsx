function BrandMark({ withText = false }: { withText?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-black bg-[var(--brand-secondary)] font-display text-2xl shadow-[-4px_4px_0px_#000] md:h-16 md:w-16 md:text-3xl">
        T
      </div>
      {withText ? (
        <div className="text-left">
          <p className="font-display text-2xl leading-none md:text-3xl">Tenderz</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-primary-soft)]">Cloud Kitchen</p>
        </div>
      ) : null}
    </div>
  );
}

export default BrandMark;
