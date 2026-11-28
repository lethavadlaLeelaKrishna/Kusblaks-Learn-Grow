// Reusable presentational component driven entirely by props
const SectionHeading = ({ eyebrow, title, subtitle, align = 'left', className = '' }) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold text-white tracking-widest uppercase">{eyebrow}</span>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">{title}</h2>
      {subtitle && <p className="text-white/75 mt-3 max-w-xl">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
