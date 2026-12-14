"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Linkedin } from "lucide-react";
import { SafeImage } from "@/components/safe-image";

type Person = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  detail: {
    icon: typeof Phone;
    label: string;
    value: string;
    href: string;
  };
};

const people: Person[] = [
  {
    name: "Anastasiya Dmytryk",
    role: "CEO",
    image: "/images/logo_favi/nastia.png",
    linkedin: "https://www.linkedin.com/in/anastasiya-dmytryk-009a29204/",
    detail: {
      icon: Phone,
      label: "Phone (WhatsApp)",
      value: "+1 (415) 317-2089",
      href: "https://wa.me/14153172089"
    }
  },
  {
    name: "Danil Gorbunov",
    role: "Product Designer & Full-Stack Developer",
    image: "/images/logo_favi/danil.png",
    linkedin: "https://www.linkedin.com/in/danilgorbunov/",
    detail: {
      icon: Mail,
      label: "Email",
      value: "danilgorbunov@gmail.com",
      href: "mailto:danilgorbunov@gmail.com"
    }
  }
];

const iconBox =
  "bg-[#262626] border border-[#262626] p-3 rounded-lg shrink-0";
const linkClass =
  "text-[#E5E5E5] hover:text-[#F5F5F5] transition-colors duration-200 font-light inline-block break-all";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20 pb-12">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#E5E5E5] mb-6 tracking-tight"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-[#A3A3A3] max-w-2xl mx-auto font-light leading-relaxed"
          >
            Ready to start your next project? Let's discuss how we can bring your ideas to life
            with exceptional design and user experience.
          </motion.p>
        </motion.div>

        {/* People */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-6">
          {people.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#171717] border border-[#262626] rounded-lg p-8 text-center"
            >
              <div className="w-32 h-32 rounded-full bg-[#262626] border border-[#262626] mx-auto mb-4 overflow-hidden">
                <SafeImage
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-xl font-bold text-[#E5E5E5] mb-1 tracking-tight">
                {person.name}
              </h2>
              <p className="text-sm text-[#A3A3A3] font-light mb-6">{person.role}</p>

              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-4">
                  <div className={iconBox}>
                    <person.detail.icon className="h-5 w-5 text-[#E5E5E5]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#737373] font-light uppercase tracking-wider mb-1">
                      {person.detail.label}
                    </div>
                    <a
                      href={person.detail.href}
                      target={person.detail.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {person.detail.value}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className={iconBox}>
                    <Linkedin className="h-5 w-5 text-[#E5E5E5]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#737373] font-light uppercase tracking-wider mb-1">
                      LinkedIn
                    </div>
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {person.name}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Address */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-[#171717] border border-[#262626] rounded-lg p-6 flex items-start space-x-4">
            <div className={iconBox}>
              <MapPin className="h-5 w-5 text-[#E5E5E5]" />
            </div>
            <div>
              <div className="text-xs text-[#737373] font-light uppercase tracking-wider mb-1">
                Address
              </div>
              <div className="text-[#E5E5E5] font-light">11527 Gallatin Trl, Parrish, FL 34219</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
