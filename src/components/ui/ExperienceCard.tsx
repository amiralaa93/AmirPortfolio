type Props = {
    company: string;
    role: string;
    period: string;
    highlights: string[];
    logoUrl?: string; // optional logo
    tech?: string[];  // optional tech stack
  };
  
  export function ExperienceCard({
    company,
    role,
    period,
    highlights,
    logoUrl,
    tech,
  }: Props) {
    return (
      <div className="relative rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-lg transition hover:shadow-xl">
        {/* Header: Logo + Role */}
        <div className="flex items-center justify-between mb-4">
          {logoUrl && (
            <img
              src={logoUrl}
              alt={`${company} logo`}
              className="h-10 w-10 rounded-lg object-contain"
            />
          )}
          <div className="ml-4 flex-1">
            <h3 className="text-xl font-semibold text-white">{role}</h3>
            <p className="text-sm text-neutral-400">{company}</p>
          </div>
          <span className="text-sm text-neutral-500">{period}</span>
        </div>
  
        {/* Highlights */}
        <ul className="mt-3 list-disc pl-5 space-y-2 text-neutral-300">
          {highlights.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
  
        {/* Optional Tech Tags */}
        {tech && tech.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-neutral-700 px-2 py-1 text-xs text-neutral-400"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }  

  export default ExperienceCard;