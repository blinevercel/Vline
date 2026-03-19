"use client";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import solutionsPackaging from "@/assets/solutions-packaging.jpg";
import solutionsOffice from "@/assets/solutions-office.png";
import solutionsBranding from "@/assets/solutions-branding.jpg";
import solucionescar from "@/assets/soluciones-car.png";
import solucionescolores from "@/assets/soluciones-colores.jpeg";
import { motion } from "framer-motion";

const solutions = [
  {
    title: "Empaques premium",
    description:
      "Cajas, packaging de regalo y presentaciones de producto que hacen que tu marca se vea exactamente como la imaginas.",
    image: solutionsPackaging,
    alt: "Empaques personalizados premium",
  },
  {
    title: "Office Branding",
    description:
      "Transforma tu espacio de trabajo con señalización, gráficos en paredes y materiales de oficina personalizados que reflejen la identidad de tu marca.",
    image: solutionsOffice,
    alt: "Office branding y personalización de espacios",
  },
  {
    title: "Branding corporativo",
    description:
      "Materiales para eventos, lanzamientos e identidad de marca — para que cada punto de contacto con tu cliente diga algo sobre quién eres.",
    image: solutionsBranding,
    alt: "Empaques y bolsas con marca corporativa",
  },
  {
    title: "Servicio de Car Wrapping",
    description:
      "Elevamos la estética de tu vehículo al siguiente nivel. Especialistas en car wrapping de alta gama, infinidad de colores y acabados, protege la pintura original.",
    image: solucionescar,
    alt: "Servicio de car wrapping premium",
  },
  {
    title: "Diseño Personalizado",
    description:
      "Del concepto a la pieza final. Diseñamos empaques y materiales a medida para que el resultado sea exactamente lo que tenías en mente.",
    image: solucionescolores,
    alt: "Diseño personalizado y branding premium",
  },
];

const SolutionsSection = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const pairedSolutions = solutions.slice(0, solutions.length - (solutions.length % 2));
  const lastSolution = solutions.length % 2 !== 0 ? solutions[solutions.length - 1] : null;

  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {pairedSolutions.map((sol, index) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: false }}
              className="group bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={sol.image.src}
                  alt={sol.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-3">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{sol.description}</p>
                <Button variant="cta" onClick={() => scrollTo("#quote")}>
                  Solicitar cotización
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}

          {lastSolution && (
            <motion.div
              key={lastSolution.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: pairedSolutions.length * 0.15 }}
              viewport={{ once: false }}
              className="group bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 md:col-span-2 md:max-w-[calc(50%-1rem)] md:mx-auto"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={lastSolution.image.src}
                  alt={lastSolution.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-3">{lastSolution.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{lastSolution.description}</p>
                <Button variant="cta" onClick={() => scrollTo("#quote")}>
                  Solicitar cotización
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
