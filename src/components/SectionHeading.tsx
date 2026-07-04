type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment} ${align === 'center' ? '' : 'ml-0'}`}>
      <span className="reveal inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 ring-1 ring-brand-200">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
        {eyebrow}
      </span>
      <h2 className="reveal mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-[2.5rem]">
        {title}
      </h2>
      {description && (
        <p className="reveal mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
