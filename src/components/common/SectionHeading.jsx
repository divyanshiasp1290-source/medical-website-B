export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  eyebrowTone = 'lavender',
  action = null,
}) {
  const toneMap = {
    lavender: 'bg-lavender text-royal-purple',
    mint: 'bg-mint text-teal-dark',
    peach: 'bg-peach text-[#B94B4C]',
    yellow: 'bg-soft-yellow text-[#8C6509]',
  };

  const alignment =
    align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'text-left items-start';

  if (action) {
    return (
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className={`flex flex-col gap-2.5 ${alignment}`}>
          {eyebrow && (
            <span
              className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                toneMap[eyebrowTone] || toneMap.lavender
              }`}
            >
              {eyebrow}
            </span>
          )}
          <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]">
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <div className="shrink-0">{action}</div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-2.5 ${alignment}`}>
      {eyebrow && (
        <span
          className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
            toneMap[eyebrowTone] || toneMap.lavender
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
