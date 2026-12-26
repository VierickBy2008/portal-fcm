"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Upload, Check, Copy, Trash2, Loader2 } from "lucide-react";
import {
  DisenoPortadaId,
  HeroAcademicoConfig,
  HeroBentoConfig,
  HeroHarvardConfig,
  ImagenStorage,
  Noticia,
} from "../../types/portal";
import { AdminHeroTab } from "./AdminHeroTab";
import { sanitizarUrlImagenSegura } from "../../utils/securitySanitizer";

interface AdminStorageTabProps {
  noticias?: Noticia[];
  categoriaNuevaImagen: ImagenStorage["categoria"];
  setCategoriaNuevaImagen: React.Dispatch<React.SetStateAction<ImagenStorage["categoria"]>>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  subiendoStorage: boolean;
  handleSubirArchivoStorage: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void> | void;
  imagenesStorage: ImagenStorage[];
  urlCopiadaId: string | null;
  setUrlCopiadaId: React.Dispatch<React.SetStateAction<string | null>>;
  eliminandoStorageId?: string | null;
  handleEliminarImagenStorage?: (img: ImagenStorage) => Promise<void> | void;
  lanzarToast: (msg: string) => void;
  handleUsarComoFondoHero: (
    url: string,
    nuevoBlur?: number,
    nuevaOpacity?: number,
    nuevoColor?: string
  ) => Promise<void> | void;
  handleUsarComoLogo: (url: string) => Promise<void> | void;
  heroBgInputUrl: string;
  setHeroBgInputUrl: React.Dispatch<React.SetStateAction<string>>;
  heroBgUrl: string;
  heroBlur: number;
  setHeroBlur: React.Dispatch<React.SetStateAction<number>>;
  heroOverlayOpacity: number;
  setHeroOverlayOpacity: React.Dispatch<React.SetStateAction<number>>;
  heroOverlayColor: string;
  setHeroOverlayColor: React.Dispatch<React.SetStateAction<string>>;
  disenoPortadaActivo?: DisenoPortadaId;
  heroConfigBento?: HeroBentoConfig;
  heroConfigHarvard?: HeroHarvardConfig;
  heroConfigAcademico?: HeroAcademicoConfig;
  onGuardarHeroBento?: (cfg: HeroBentoConfig) => Promise<void> | void;
  onGuardarHeroHarvard?: (cfg: HeroHarvardConfig) => Promise<void> | void;
  onGuardarHeroAcademico?: (cfg: HeroAcademicoConfig) => Promise<void> | void;
  onSubirFondoHero?: (file: File) => Promise<string | null>;
}

export function AdminStorageTab({
  noticias = [],
  categoriaNuevaImagen,
  setCategoriaNuevaImagen,
  fileInputRef,
  subiendoStorage,
  handleSubirArchivoStorage,
  imagenesStorage,
  urlCopiadaId,
  setUrlCopiadaId,
  eliminandoStorageId = null,
  handleEliminarImagenStorage,
  lanzarToast,
  handleUsarComoFondoHero,
  handleUsarComoLogo,
  heroBgInputUrl,
  setHeroBgInputUrl,
  heroBgUrl,
  heroBlur,
  setHeroBlur,
  heroOverlayOpacity,
  setHeroOverlayOpacity,
  heroOverlayColor,
  setHeroOverlayColor,
  disenoPortadaActivo,
  heroConfigBento,
  heroConfigHarvard,
  heroConfigAcademico,
  onGuardarHeroBento,
  onGuardarHeroHarvard,
  onGuardarHeroAcademico,
  onSubirFondoHero,
}: AdminStorageTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 view-transition-gpu">
      <div className="lg:col-span-5 space-y-6 h-fit">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
            <ImageIcon className="w-5 h-5 text-red-700 dark:text-red-400" />
            <div>
              <h3 className="font-bold text-sm text-[#002855] dark:text-white">
                Subir Imagen a Supabase Storage
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Bucket público: <code className="font-bold text-red-700 dark:text-red-400">fcm-assets</code>
              </p>
            </div>
          </div>
          <select
            value={categoriaNuevaImagen}
            onChange={(e) =>
              setCategoriaNuevaImagen(e.target.value as ImagenStorage["categoria"])
            }
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-red-600 dark:focus:border-red-500"
          >
            <option value="Logo Institucional">Logo Institucional Transparente (Navbar)</option>
            <option value="Fondo Hero Home">Fondo Difuminado para el Hero del Home</option>
            <option value="Banner Noticia">Banner para Noticias del Home</option>
            <option value="Foto Facultad">Foto Referencial de la Facultad</option>
          </select>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="rounded-2xl border-2 border-dashed border-blue-900/40 dark:border-blue-700/50 hover:border-red-600 dark:hover:border-red-500 bg-slate-50 dark:bg-slate-950/60 p-6 text-center cursor-pointer space-y-2 transition-colors"
          >
            <Upload className="w-8 h-8 text-[#002855] dark:text-blue-300 mx-auto" />
            <p className="text-xs font-bold text-[#002855] dark:text-blue-300">
              {subiendoStorage
                ? "Subiendo imagen..."
                : "Haz clic aquí para elegir una imagen de tu PC"}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleSubirArchivoStorage}
              className="hidden"
            />
          </div>
        </div>

        {/* Configuración directa del Fondo Difuminado, Opacidad y Color del Hero */}
        <AdminHeroTab
          noticias={noticias}
          heroBgInputUrl={heroBgInputUrl}
          setHeroBgInputUrl={setHeroBgInputUrl}
          heroBgUrl={heroBgUrl}
          heroBlur={heroBlur}
          setHeroBlur={setHeroBlur}
          heroOverlayOpacity={heroOverlayOpacity}
          setHeroOverlayOpacity={setHeroOverlayOpacity}
          heroOverlayColor={heroOverlayColor}
          setHeroOverlayColor={setHeroOverlayColor}
          handleUsarComoFondoHero={handleUsarComoFondoHero}
          disenoPortadaActivo={disenoPortadaActivo}
          heroConfigBento={heroConfigBento}
          heroConfigHarvard={heroConfigHarvard}
          heroConfigAcademico={heroConfigAcademico}
          onGuardarHeroBento={onGuardarHeroBento}
          onGuardarHeroHarvard={onGuardarHeroHarvard}
          onGuardarHeroAcademico={onGuardarHeroAcademico}
          onSubirFondoHero={onSubirFondoHero}
        />
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
        {(() => {
          const imagenesVisibles = imagenesStorage.filter(
            (img) => !img.id?.startsWith("__fcm_")
          );
          if (imagenesVisibles.length === 0) {
            return (
              <div className="sm:col-span-2 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
                <ImageIcon className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  No hay imágenes en el catálogo de Storage
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sube una nueva imagen desde el panel izquierdo para usarla en el Hero, Logo o Noticias.
                </p>
              </div>
            );
          }
          return imagenesVisibles.map((img) => {
            const eliminando = eliminandoStorageId === img.id;
            return (
              <StorageImageCard
                key={img.id}
                img={img}
                urlCopiadaId={urlCopiadaId}
                setUrlCopiadaId={setUrlCopiadaId}
                eliminando={eliminando}
                handleEliminarImagenStorage={handleEliminarImagenStorage}
                lanzarToast={lanzarToast}
                handleUsarComoFondoHero={handleUsarComoFondoHero}
                handleUsarComoLogo={handleUsarComoLogo}
              />
            );
          });
        })()}
      </div>
    </div>
  );
}

interface StorageImageCardProps {
  img: ImagenStorage;
  urlCopiadaId: string | null;
  setUrlCopiadaId: React.Dispatch<React.SetStateAction<string | null>>;
  eliminando: boolean;
  handleEliminarImagenStorage?: (img: ImagenStorage) => Promise<void> | void;
  lanzarToast: (msg: string) => void;
  handleUsarComoFondoHero: (
    url: string,
    nuevoBlur?: number,
    nuevaOpacity?: number,
    nuevoColor?: string
  ) => Promise<void> | void;
  handleUsarComoLogo: (url: string) => Promise<void> | void;
}

function StorageImageCard({
  img,
  urlCopiadaId,
  setUrlCopiadaId,
  eliminando,
  handleEliminarImagenStorage,
  lanzarToast,
  handleUsarComoFondoHero,
  handleUsarComoLogo,
}: StorageImageCardProps) {
  const [confirmando, setConfirmando] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-36 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <img
            src={sanitizarUrlImagenSegura(img.url_publica)}
            alt={img.nombre_archivo}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded bg-[#002855] text-white text-[10px] font-bold">
            {img.categoria}
          </span>
        </div>
        <div className="p-3.5">
          <p className="text-xs font-bold text-[#002855] dark:text-white truncate">
            {img.nombre_archivo}
          </p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500">
            {img.tamano_kb} • {img.fecha_subida}
          </p>
        </div>
      </div>
      <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(img.url_publica);
            setUrlCopiadaId(img.id);
            setTimeout(() => setUrlCopiadaId(null), 2000);
            lanzarToast("📋 URL pública copiada.");
          }}
          className="flex-1 py-1.5 px-2 rounded-lg bg-[#002855] text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
        >
          {urlCopiadaId === img.id ? (
            <>
              <Check className="w-3 h-3" /> Copiada
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" /> Copiar URL
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => handleUsarComoFondoHero(img.url_publica)}
          className="py-1.5 px-2.5 rounded-lg bg-blue-100 dark:bg-blue-950 hover:bg-[#002855] hover:text-white text-[#002855] dark:text-blue-300 text-[11px] font-bold transition-colors cursor-pointer"
        >
          Usar en Hero
        </button>
        <button
          type="button"
          onClick={() => handleUsarComoLogo(img.url_publica)}
          className="py-1.5 px-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-red-700 hover:text-white text-slate-800 dark:text-slate-200 text-[11px] font-bold transition-colors cursor-pointer"
        >
          Usar como Logo
        </button>
        {handleEliminarImagenStorage && (
          confirmando ? (
            <div className="w-full flex gap-1.5 pt-1">
              <button
                type="button"
                disabled={eliminando}
                onClick={async () => {
                  setConfirmando(false);
                  await handleEliminarImagenStorage(img);
                }}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                {eliminando ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" /> Eliminando...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3 h-3" /> Confirmar eliminación
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={eliminando}
                onClick={() => setConfirmando(false)}
                className="py-1.5 px-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold transition-colors cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={eliminando}
              onClick={() => setConfirmando(true)}
              title="Eliminar imagen del catálogo y de Supabase Storage"
              className="py-1.5 px-2.5 rounded-lg bg-red-50 dark:bg-red-950/60 hover:bg-red-600 hover:text-white text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/60 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              {eliminando ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Trash2 className="w-3 h-3" />
              )}
              <span>Eliminar</span>
            </button>
          )
        )}
      </div>
    </div>
  );
}
