"use client";

import React, { useState } from "react";
import { Building2, Edit3, Layers, Plus, Trash2 } from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  ColorTemaUnmsm,
  FacultadUnmsm,
} from "@/app/types/portal";
import { obtenerTemaPorColor } from "@/app/data/unmsmEstructuraData";

const COLORES_DISPONIBLES: Array<{ id: ColorTemaUnmsm; label: string }> = [
  { id: "blue", label: "Azul Institucional" },
  { id: "red", label: "Rojo San Marcos" },
  { id: "emerald", label: "Verde Ciencias / Salud" },
  { id: "orange", label: "Ámbar / Naranja" },
  { id: "purple", label: "Púrpura Humanidades" },
  { id: "indigo", label: "Índigo Tecnológico" },
  { id: "teal", label: "Turquesa" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

interface AdminEstructuraPanelProps {
  vista: "areas" | "facultades";
  areasAcademicas: AreaAcademica[];
  facultades: FacultadUnmsm[];
  carreras: Carrera[];
  onGuardarEstructura: (
    nuevasAreas: AreaAcademica[],
    nuevasFacultades: FacultadUnmsm[]
  ) => Promise<void> | void;
}

export function AdminEstructuraPanel({
  vista,
  areasAcademicas,
  facultades,
  carreras,
  onGuardarEstructura,
}: AdminEstructuraPanelProps) {
  // Estado formulario de Área
  const [editAreaId, setEditAreaId] = useState("");
  const [areaLetra, setAreaLetra] = useState("");
  const [areaNombre, setAreaNombre] = useState("");
  const [areaNombreCorto, setAreaNombreCorto] = useState("");
  const [areaDesc, setAreaDesc] = useState("");
  const [areaColor, setAreaColor] = useState<ColorTemaUnmsm>("blue");
  const [areaImg, setAreaImg] = useState("");

  // Estado formulario de Facultad
  const [filtroAreaFac, setFiltroAreaFac] = useState<string>("TODAS");
  const [editFacId, setEditFacId] = useState("");
  const [facCodigo, setFacCodigo] = useState("");
  const [facNombre, setFacNombre] = useState("");
  const [facAreaId, setFacAreaId] = useState(areasAcademicas[0]?.id || "area-b");
  const [facDesc, setFacDesc] = useState("");
  const [facColor, setFacColor] = useState<ColorTemaUnmsm>("blue");

  const limpiarFormArea = () => {
    setEditAreaId("");
    setAreaLetra("");
    setAreaNombre("");
    setAreaNombreCorto("");
    setAreaDesc("");
    setAreaColor("blue");
    setAreaImg("");
  };

  const cargarAreaEnForm = (a: AreaAcademica) => {
    setEditAreaId(a.id);
    setAreaLetra(a.letra);
    setAreaNombre(a.nombre);
    setAreaNombreCorto(a.nombre_corto);
    setAreaDesc(a.descripcion);
    setAreaColor(a.color_tema);
    setAreaImg(a.imagen_url || "");
  };

  const handleGuardarArea = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!areaNombre.trim() || !areaLetra.trim()) return;
    const id = editAreaId || `area-${slugify(areaLetra) || Date.now().toString(36)}`;
    const nueva: AreaAcademica = {
      id,
      letra: areaLetra.trim().toUpperCase().slice(0, 4),
      nombre: areaNombre.trim(),
      nombre_corto: areaNombreCorto.trim() || areaNombre.trim(),
      descripcion: areaDesc.trim(),
      color_tema: areaColor,
      imagen_url: areaImg.trim() || undefined,
    };

    const lista = editAreaId
      ? areasAcademicas.map((a) => (a.id === editAreaId ? nueva : a))
      : [...areasAcademicas, nueva];

    await onGuardarEstructura(lista, facultades);
    limpiarFormArea();
  };

  const handleEliminarArea = async (areaId: string) => {
    const facsEnArea = facultades.filter((f) => f.area_id === areaId).length;
    if (facsEnArea > 0) {
      alert(
        `No puedes eliminar esta área porque tiene ${facsEnArea} facultad(es) asignadas. Reasigna primero esas facultades a otra área.`
      );
      return;
    }
    if (!confirm("¿Eliminar esta Área Académica de la estructura UNMSM?")) return;
    await onGuardarEstructura(
      areasAcademicas.filter((a) => a.id !== areaId),
      facultades
    );
  };

  const limpiarFormFac = () => {
    setEditFacId("");
    setFacCodigo("");
    setFacNombre("");
    setFacAreaId(areasAcademicas[0]?.id || "area-b");
    setFacDesc("");
    setFacColor("blue");
  };

  const cargarFacEnForm = (f: FacultadUnmsm) => {
    setEditFacId(f.id);
    setFacCodigo(f.codigo);
    setFacNombre(f.nombre);
    setFacAreaId(f.area_id);
    setFacDesc(f.descripcion);
    setFacColor(f.color_tema || "blue");
  };

  const handleGuardarFacultad = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facNombre.trim()) return;
    const id = editFacId || `fac-${slugify(facNombre) || Date.now().toString(36)}`;
    const nueva: FacultadUnmsm = {
      id,
      codigo: facCodigo.trim().toUpperCase().slice(0, 12) || "FAC",
      nombre: facNombre.trim(),
      area_id: facAreaId,
      descripcion: facDesc.trim(),
      color_tema: facColor,
    };

    const lista = editFacId
      ? facultades.map((f) => (f.id === editFacId ? nueva : f))
      : [...facultades, nueva];

    await onGuardarEstructura(areasAcademicas, lista);
    limpiarFormFac();
  };

  const handleEliminarFacultad = async (facId: string) => {
    const carsEnFac = carreras.filter((c) => c.facultad_id === facId).length;
    if (carsEnFac > 0) {
      alert(
        `No puedes eliminar esta facultad porque tiene ${carsEnFac} escuela(s) asignadas. Reasígnalas primero.`
      );
      return;
    }
    if (!confirm("¿Eliminar esta Facultad de la estructura UNMSM?")) return;
    await onGuardarEstructura(
      areasAcademicas,
      facultades.filter((f) => f.id !== facId)
    );
  };

  if (vista === "areas") {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 view-transition-gpu">
        <form
          onSubmit={handleGuardarArea}
          className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5 h-fit"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-sm text-[#002855] dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-red-600" />
              {editAreaId ? "Editar Área Académica" : "Crear Nueva Área Académica"}
            </h3>
            {editAreaId && (
              <button
                type="button"
                onClick={limpiarFormArea}
                className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
              >
                Cancelar
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Letra *
              </label>
              <input
                type="text"
                required
                value={areaLetra}
                onChange={(e) => setAreaLetra(e.target.value)}
                placeholder="ej. A, B, F"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Color Institucional
              </label>
              <select
                value={areaColor}
                onChange={(e) => setAreaColor(e.target.value as ColorTemaUnmsm)}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
              >
                {COLORES_DISPONIBLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              Nombre Completo *
            </label>
            <input
              type="text"
              required
              value={areaNombre}
              onChange={(e) => setAreaNombre(e.target.value)}
              placeholder="ej. Área B: Ciencias Básicas"
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              Nombre Corto
            </label>
            <input
              type="text"
              value={areaNombreCorto}
              onChange={(e) => setAreaNombreCorto(e.target.value)}
              placeholder="ej. Ciencias Básicas"
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              URL de Imagen de Portada (opcional)
            </label>
            <input
              type="url"
              value={areaImg}
              onChange={(e) => setAreaImg(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              Descripción
            </label>
            <textarea
              rows={3}
              value={areaDesc}
              onChange={(e) => setAreaDesc(e.target.value)}
              placeholder="Describe las facultades y enfoque científico de esta área..."
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{editAreaId ? "Guardar Cambios del Área" : "Crear Área Académica"}</span>
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {areasAcademicas.map((a) => {
            const tema = obtenerTemaPorColor(a.color_tema);
            const facsCount = facultades.filter((f) => f.area_id === a.id).length;
            const carsCount = carreras.filter((c) => c.area_id === a.id).length;
            return (
              <div
                key={a.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold text-white ${tema.headerBg}`}>
                      ÁREA {a.letra}
                    </span>
                    <span className="text-xs font-extrabold text-[#002855] dark:text-white">
                      {a.nombre}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      ({facsCount} facultades • {carsCount} escuelas)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {a.descripcion}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => cargarAreaEnForm(a)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-[#002855] dark:text-blue-300 cursor-pointer"
                    title="Editar Área"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleEliminarArea(a.id)}
                    className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-400 hover:bg-red-700 hover:text-white cursor-pointer"
                    title="Eliminar Área"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Vista: FACULTADES
  const facultadesFiltradas =
    filtroAreaFac === "TODAS"
      ? facultades
      : facultades.filter((f) => f.area_id === filtroAreaFac);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 view-transition-gpu">
      <form
        onSubmit={handleGuardarFacultad}
        className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5 h-fit"
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="font-bold text-sm text-[#002855] dark:text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-red-600" />
            {editFacId ? "Editar Facultad UNMSM" : "Crear Nueva Facultad UNMSM"}
          </h3>
          {editFacId && (
            <button
              type="button"
              onClick={limpiarFormFac}
              className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
            >
              Cancelar
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              Sigla *
            </label>
            <input
              type="text"
              required
              value={facCodigo}
              onChange={(e) => setFacCodigo(e.target.value)}
              placeholder="ej. FCM, FISI"
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-white"
            />
          </div>
          <div className="col-span-2">
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
              Área Académica *
            </label>
            <select
              value={facAreaId}
              onChange={(e) => setFacAreaId(e.target.value)}
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
            >
              {areasAcademicas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
            Nombre de la Facultad *
          </label>
          <input
            type="text"
            required
            value={facNombre}
            onChange={(e) => setFacNombre(e.target.value)}
            placeholder="ej. Facultad de Ciencias Matemáticas"
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
            Color de Tarjeta
          </label>
          <select
            value={facColor}
            onChange={(e) => setFacColor(e.target.value as ColorTemaUnmsm)}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
          >
            {COLORES_DISPONIBLES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
            Descripción
          </label>
          <textarea
            rows={3}
            value={facDesc}
            onChange={(e) => setFacDesc(e.target.value)}
            placeholder="Breve reseña institucional de la facultad..."
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{editFacId ? "Guardar Cambios de Facultad" : "Crear Facultad"}</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl">
          <button
            type="button"
            onClick={() => setFiltroAreaFac("TODAS")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              filtroAreaFac === "TODAS"
                ? "bg-[#002855] text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            Todas ({facultades.length})
          </button>
          {areasAcademicas.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setFiltroAreaFac(a.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filtroAreaFac === a.id
                  ? "bg-[#8B1515] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              Área {a.letra} ({facultades.filter((f) => f.area_id === a.id).length})
            </button>
          ))}
        </div>

        <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {facultadesFiltradas.map((f) => {
            const areaObj = areasAcademicas.find((a) => a.id === f.area_id);
            const tema = obtenerTemaPorColor(f.color_tema || areaObj?.color_tema);
            const escCount = carreras.filter((c) => c.facultad_id === f.id).length;
            return (
              <div
                key={f.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold text-white ${tema.headerBg}`}>
                      {f.codigo}
                    </span>
                    <span className="text-xs font-extrabold text-[#002855] dark:text-white">
                      {f.nombre}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">
                      • Área {areaObj?.letra || "?"} • {escCount} escuelas
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {f.descripcion}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => cargarFacEnForm(f)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-[#002855] dark:text-blue-300 cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleEliminarFacultad(f.id)}
                    className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-400 hover:bg-red-700 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
