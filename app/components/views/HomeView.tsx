"use client";

import React from "react";
import type {
  AreaAcademica,
  CalendarioSemestralConfig,
  Carrera,
  CarreraId,
  CursoMalla,
  DisenoPortadaId,
  Docente,
  FacultadUnmsm,
  HeroAcademicoConfig,
  HeroBentoConfig,
  HeroHarvardConfig,
  MaterialRepositorio,
  Noticia,
  OrgulloItem,
  VistaPortal,
} from "@/app/types/portal";
import type { AdminTabId } from "@/app/components/admin/AdminNavbar";
import { HomeViewBento } from "@/app/components/views/HomeViewBento";
import { HomeViewHarvard } from "@/app/components/views/HomeViewHarvard";
import { HomeViewAcademico } from "@/app/components/views/HomeViewAcademico";

export interface HomeViewProps {
  cargandoConfig: boolean;
  disenoPortadaActivo?: DisenoPortadaId;
  heroConfigBento?: HeroBentoConfig;
  heroConfigHarvard?: HeroHarvardConfig;
  heroConfigAcademico?: HeroAcademicoConfig;
  slideActivoHero: number;
  totalSlidesHero: number;
  setPausarSliderHero: (v: boolean) => void;
  anteriorSlideHero: () => void;
  siguienteSlideHero: () => void;
  cambiarSlideHero: (idx: number) => void;
  heroBgUrl: string;
  heroDefaultBgUrl: string;
  heroBlur: number;
  heroOverlayColor: string;
  heroOverlayOpacity: number;
  adminAutenticado: boolean;
  setModalHeroFondoAbierto: (v: boolean) => void;
  busquedaGlobal: string;
  setBusquedaGlobal: (v: string) => void;
  resultadosBusquedaHero: {
    cursos: CursoMalla[];
    materiales: MaterialRepositorio[];
  };
  areasAcademicas: AreaAcademica[];
  facultades: FacultadUnmsm[];
  carreras: Carrera[];
  malla: CursoMalla[];
  noticias: Noticia[];
  noticiasDestacadas: Noticia[];
  orgulloItems: OrgulloItem[];
  docentes: Docente[];
  busquedaDocentes: string;
  setBusquedaDocentes: (v: string) => void;
  calendarioConfig: CalendarioSemestralConfig;
  navegar: (
    ruta: VistaPortal,
    opciones?: {
      areaId?: string;
      facultadId?: string | null;
      carreraId?: CarreraId;
      noticiaId?: string;
      docenteCarrera?: "TODAS" | CarreraId;
      skipScroll?: boolean;
    }
  ) => void;
  navegarACarrera: (id: CarreraId) => void;
  handleDescargarTripticoPorCarrera: (car: Carrera, e: React.MouseEvent) => void;
  abrirNoticiaDetalle: (idNoticia: string) => void;
  setModalDetalleOrgullo: (item: OrgulloItem | null) => void;
  setTabAdmin: (tab: AdminTabId) => void;
  modoAvance1?: boolean;
}

export function HomeView(props: HomeViewProps) {
  const diseno = props.disenoPortadaActivo || "academico_moderno";
  return (
    <div className="layout-switch-gpu flex-1 flex flex-col w-full">
      {diseno === "bento_moderno" ? (
        <HomeViewBento {...props} />
      ) : diseno === "harvard_editorial" ? (
        <HomeViewHarvard {...props} />
      ) : (
        <HomeViewAcademico {...props} />
      )}
    </div>
  );
}
