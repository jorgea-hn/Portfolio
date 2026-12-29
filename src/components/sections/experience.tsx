'use client';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
}

interface ExperienceProps {
  title: string;
  items: ExperienceItem[];
}

export function Experience({ title, items }: ExperienceProps) {
  return (
    <section id="experiencia" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{title}</h2>
        <div className="space-y-8">
          {items.map((item, i) => (
            <div key={i} className="border-l-2 border-primary pl-6">
              <p className="text-sm text-muted-foreground">{item.period}</p>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-primary font-medium">{item.company}</p>
              <p className="text-muted-foreground mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
