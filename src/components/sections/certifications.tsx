'use client';

import { motion } from 'framer-motion';

interface Cert {
  name: string;
  issuer: string;
  date: string;
}

interface CertificationsProps {
  title: string;
  items: Cert[];
}

export function Certifications({ title, items }: CertificationsProps) {
  return (
    <section id="certificaciones" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-card border rounded-lg p-4 shadow-sm"
            >
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.issuer} · {c.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
