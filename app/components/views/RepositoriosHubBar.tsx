"use client";

import React from "react";
import { FolderGit2, GraduationCap, Library } from "lucide-react";
import type { VistaPortal } from "@/app/types/portal";
import { useI18n } from "@/app/i18n/I18nProvider";

interface RepositoriosHubBarProps {
  activo: "/repositorio" | "/tesis" | "/recursos";
  navegar: (vista: VistaPortal) => void;
}

export function RepositoriosHubBar({ activo, navegar }: RepositoriosHubBarProps) {
  const { t } = useI18n();
  const tabs: Array<{
    vista: "/repositorio" | "/tesis" | "/recursos";
    label: string;
    sub: string;
    icon: React.ReactNode;
  }> = [
    {
      vista: "/repositorio",
      label: t("hub.repoLabel"),
      sub: t("hub.repoSub"),
      icon: <FolderGit2 className="w-4 h-4" />,
    },
    {
      vista: "/tesis",
      label: t("hub.tesisLabel"),
      sub: t("hub.tesisSub"),
      icon: <GraduationCap className="w-4 h-4" />,
    },
    {
      vista: "/recursos",
      label: t("hub.recursosLabel"),
      sub: t("hub.recursosSub"),
      icon: <Library className="w-4 h-4" />,
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {tabs.map((tab) => {
          const isSelected = activo === tab.vista;
          return (
            <button
              key={tab.vista}
              type="button"
              onClick={() => navegar(tab.vista)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#002855] text-white shadow-md border-b-2 border-red-600"
                  : "bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-transparent"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected
                    ? "bg-red-700 text-amber-200"
                    : "bg-blue-50 dark:bg-slate-800 text-[#002855] dark:text-blue-300"
                }`}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold truncate">{tab.label}</div>
                <div
                  className={`text-[11px] truncate ${
                    isSelected ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {tab.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
