"use client";

import React from "react";
import { GraduationCap, Lock, Mail, MapPin, Phone } from "lucide-react";
import type { DisenoPortadaId } from "@/app/types/portal";
import { Facebook, Instagram, Linkedin, Youtube } from "@/app/utils/portalFormatters";
import { useI18n } from "@/app/i18n/I18nProvider";

interface FooterProps {
  logoUrl: string;
  onOpenAdmin: () => void;
  disenoActivo?: DisenoPortadaId;
}

export function Footer({ logoUrl, onOpenAdmin, disenoActivo = "bento_moderno" }: FooterProps) {
  const { t } = useI18n();
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";

  return (
    <footer
      className={`text-white pt-12 pb-8 mt-16 print:hidden ${
        esHarvard
          ? "bg-[#0d0507] border-t-4 border-[#8B1515]"
          : esAcademico
          ? "bg-[#001429] border-t-4 border-[#8B1515]"
          : "bg-[#001833] border-t-4 border-red-700"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="Logo Oficial MATHUB" className="h-11 w-auto object-contain" />
              <div>
                <p
                  className={`font-bold text-sm tracking-wide text-white ${
                    esHarvard ? "font-harvard-serif text-base" : ""
                  }`}
                >
                  MATHUB
                </p>
                <p className="text-xs text-blue-200">
                  {t("footer.subtitle")}
                </p>
              </div>
            </div>
            <p className="text-xs text-blue-200/90 leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          <div className="space-y-2 text-xs text-blue-200">
            <p className="font-bold uppercase tracking-wider text-white mb-2">{t("footer.contactTitle")}</p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-400 shrink-0" />
              <span>{t("footer.address")}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-red-400 shrink-0" />
              <span>{t("footer.phone")}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-red-400 shrink-0" />
              <span>informes@unmsm.edu.pe</span>
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-bold uppercase tracking-wider text-xs text-white">{t("footer.socialTitle")}</p>
            <p className="text-xs text-blue-200">
              {t("footer.socialDesc")}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/1551UNMSM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Oficial UNMSM"
                title="Facebook Oficial UNMSM"
                className="w-10 h-10 rounded-xl bg-blue-950 hover:bg-[#1877F2] border border-blue-800 flex items-center justify-center transition-all hover:scale-105 shadow-xs"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.instagram.com/unmsm_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Oficial UNMSM"
                title="Instagram Oficial UNMSM"
                className="w-10 h-10 rounded-xl bg-blue-950 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 border border-blue-800 flex items-center justify-center transition-all hover:scale-105 shadow-xs"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.youtube.com/@UNMSMOficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Oficial UNMSM"
                title="Canal Oficial de YouTube UNMSM"
                className="w-10 h-10 rounded-xl bg-blue-950 hover:bg-[#FF0000] border border-blue-800 flex items-center justify-center transition-all hover:scale-105 shadow-xs"
              >
                <Youtube className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/school/universidad-nacional-mayor-de-san-marcos/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Institucional UNMSM"
                title="LinkedIn Institucional UNMSM"
                className="w-10 h-10 rounded-xl bg-blue-950 hover:bg-[#0A66C2] border border-blue-800 flex items-center justify-center transition-all hover:scale-105 shadow-xs"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-blue-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-red-400" />
            <span>{t("footer.copyright")}</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              title={t("footer.adminAccess")}
              aria-label={t("footer.adminAccess")}
              className="ml-1 p-1 rounded text-blue-400/25 hover:text-blue-200/80 transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
            </button>
          </div>
          <div className="flex flex-wrap gap-4 text-[11px]">
            <a
              href="/privacidad"
              className="hover:text-white underline decoration-amber-400"
            >
              Privacidad (Ley 29733)
            </a>
            <a
              href="/.well-known/security.txt"
              className="hover:text-white underline decoration-amber-400"
            >
              Seguridad
            </a>
            <a
              href="https://posgrado.unmsm.edu.pe/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-red-500"
            >
              Posgrado UNMSM
            </a>
            <a
              href="https://sum.unmsm.edu.pe/alumnoWebSum/login"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-red-500"
            >
              SUM UNMSM
            </a>
            <a
              href="https://tramiteonline.unmsm.edu.pe/sgdfd/mat/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-red-500"
            >
              Módulo MAT
            </a>
            <a
              href="https://cybertesis.unmsm.edu.pe/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-red-500"
            >
              Cybertesis UNMSM
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
