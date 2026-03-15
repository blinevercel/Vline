"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", budget: "", timeline: "", message: "", privacy: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacy) {
      toast.error("Por favor acepta la política de privacidad.");
      return;
    }
    toast.success("¡Mensaje enviado! Responderemos en 24 horas.");
    setForm({ name: "", company: "", email: "", phone: "", budget: "", timeline: "", message: "", privacy: false });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-2xl">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Contacto</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4">
            Conectemos.<br />Respuesta rápida.
          </h2>
          <p className="text-muted-foreground">Contáctanos para cotizaciones o preguntas.</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: false }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Nombre</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-secondary" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Empresa</label>
            <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="bg-secondary" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Correo</label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-secondary" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Teléfono</label>
              <Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-secondary" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Rango de presupuesto</label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm text-foreground"
              >
                <option value="">Seleccionar...</option>
                <option value="<5k">Menos de $5,000</option>
                <option value="5k-15k">$5,000 – $15,000</option>
                <option value="15k-50k">$15,000 – $50,000</option>
                <option value="50k+">$50,000+</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Cronograma del proyecto</label>
              <select
                value={form.timeline}
                onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm text-foreground"
              >
                <option value="">Seleccionar...</option>
                <option value="urgent">Urgente (1–2 semanas)</option>
                <option value="standard">Estándar (3–4 semanas)</option>
                <option value="flexible">Flexible (1–2 meses)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Mensaje</label>
            <Textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className="bg-secondary"
              required
            />
          </div>
          <div className="flex items-start gap-3">
            <Checkbox
              checked={form.privacy}
              onCheckedChange={(checked) => setForm({ ...form, privacy: checked as boolean })}
              id="privacy"
            />
            <label htmlFor="privacy" className="text-sm text-muted-foreground leading-snug">
              Acepto la política de privacidad y consiento ser contactado respecto a mi consulta.
            </label>
          </div>
          <Button
            variant="cta"
            size="lg"
            asChild
            className="w-full flex items-center justify-center cursor-pointer"
            onClick={() => {
              const message = `Hola, mi nombre es ${form.name || "[Tu Nombre]"} de la empresa ${form.company || "[Tu Empresa]"}. Me gustaría solicitar una cotización para un proyecto de tipo: ${form.timeline || "[Tiempo de proyecto]"}. Tengo un presupuesto de ${form.budget || "[Presupuesto]"} Mi correo de contacto es: ${form.email || "[Tu Correo]"}, el cual deseo lo siguiente ${form.message || "[mensaje]"}`;
              const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            }}
          >
            <button type="button">
              <MessageCircle className="mr-2 h-5 w-5" />
              Enviar
            </button>
          </Button>
        </motion.form>

      </div>
    </section>
  );
};

export default ContactSection;
