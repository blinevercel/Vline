"use client";
import { Instagram, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTiktok, faFacebook } from "@fortawesome/free-brands-svg-icons";

const footerLinks = {
  Servicios: ["Producción", "Prototipos", "Logística"],
  Diseño: ["Acabados", "Corporativo", "Soporte"],
};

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
            <img src="/bline-logo2.png" alt="B-Line Studio Logo" className="h-10 w-auto object-contain mb-4" />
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
            <a href="https://web.facebook.com/people/B-Line-Studio/61586446046822/?mibextid=wwXIfr&rdid=Mze6cEUbFXCwpDJG&share_url=https%3A%2F%2Fweb.facebook.com%2Fshare%2F1Coii61MWc%2F%3Fmibextid%3DwwXIfr%26_rdc%3D1%26_rdr" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebook} className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/blinestudio.pe?igsh=cnIwcXR5cmxyYmNt" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.tiktok.com/@bline.studio?_r=1&_t=ZS-94ilCHvpCER" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="TikTok">
              <FontAwesomeIcon icon={faTiktok} className="h-5 w-5" />
            </a>
            <a href="https://wa.me/933784597" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-accent transition-colors" aria-label="WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
