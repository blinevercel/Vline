"use client";
import { Instagram, MessageCircle, Facebook } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Servicios: ["Producción", "Prototipos", "Logística"],
  Diseño: ["Acabados", "Corporativo", "Soporte"],
};

const TikTokIcon = () => (
  <svg
    className="h-5 w-5"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.26 6.26 0 0 0-5.63 3.14 6.27 6.27 0 0 0 10.55 4.75 6.27 6.27 0 0 0 1.81-6.33 6.27 6.27 0 0 0-6.03-4.67 6.27 6.27 0 0 0-4.75 2.04V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.26 6.26 0 0 0-5.63 3.14 6.27 6.27 0 0 0 10.55 4.75 6.27 6.27 0 0 0 1.81-6.33" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="md:col-span-2"
          >
            <img src="/bline-logo.png" alt="B-Line Studio Logo" className="h-10 w-auto object-contain mb-4" />
            <p className="text-primary-foreground/60 text-sm max-w-sm leading-relaxed">
              Empaques personalizados premium elaborados para marcas que exigen calidad y velocidad.
            </p>
          </motion.div>
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: false }}
            >
              <h4 className="font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#services" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: false }}
          className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Premier Pack & Wrap. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="TikTok">
              <TikTokIcon />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://wa.me/933784597?text=Hola%2C%20soy%20de%20%5BEmpresa%5D%20y%20tengo%20un%20presupuesto%20aproximado%20de%20%5BPresupuesto%5D.%20%5BMensaje%5D" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
