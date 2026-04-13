"use client";

import { useState } from "react";
import Image from "next/image";

export default function TriviaMujeresSTEM() {
  const preguntas = [
    {
      pregunta: "¿Quién fue considerada la primera programadora de la historia?",
      opciones: ["Marie Curie", "Ada Lovelace", "Rosalind Franklin", "Hedy Lamarr"],
      correcta: 1,
      dato: "Ada Lovelace escribió notas sobre la máquina analítica de Babbage y es considerada una pionera de la programación.",
    },
    {
      pregunta: "¿Qué científica ganó dos premios Nobel en distintas áreas científicas?",
      opciones: ["Jane Goodall", "Marie Curie", "Dorothy Hodgkin", "Rita Levi-Montalcini"],
      correcta: 1,
      dato: "Marie Curie ganó el Nobel de Física y el Nobel de Química, un logro histórico en la ciencia.",
    },
    {
      pregunta: "¿Qué actriz e inventora aportó ideas que sirvieron de base para WiFi y Bluetooth?",
      opciones: ["Grace Hopper", "Hedy Lamarr", "Katherine Johnson", "Mae Jemison"],
      correcta: 1,
      dato: "Hedy Lamarr co-desarrolló una técnica de salto de frecuencia que influyó en tecnologías inalámbricas modernas.",
    },
    {
      pregunta: "¿Qué matemática de la NASA ayudó a calcular trayectorias espaciales clave?",
      opciones: ["Sally Ride", "Valentina Tereshkova", "Katherine Johnson", "Joan Clarke"],
      correcta: 2,
      dato: "Katherine Johnson realizó cálculos fundamentales para misiones espaciales tripuladas de la NASA.",
    },
    {
      pregunta: "¿Qué científica fue clave en el estudio de la estructura del ADN mediante rayos X?",
      opciones: ["Rosalind Franklin", "Barbara McClintock", "Lise Meitner", "Tu Youyou"],
      correcta: 0,
      dato: "Las imágenes de difracción de rayos X de Rosalind Franklin fueron esenciales para comprender la estructura del ADN.",
    },
  ];

  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState<number | null>(null);
  const [puntaje, setPuntaje] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const actual = preguntas[indice];
  const progreso = ((indice + (mostrarResultado ? 5 : 0)) / preguntas.length) * 100;

  const responder = (i: number) => {
    if (seleccion !== null) return;
    setSeleccion(i);
    if (i === actual.correcta) setPuntaje((p) => p + 1);
  };

  const siguiente = () => {
    if (indice + 1 < preguntas.length) {
      setIndice((prev) => prev + 1);
      setSeleccion(null);
    } else {
      setMostrarResultado(true);
    }
  };

  const reiniciar = () => {
    setIndice(0);
    setSeleccion(null);
    setPuntaje(0);
    setMostrarResultado(false);
  };

  if (mostrarResultado) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#5D1A78] via-[#6F2388] to-[#8B3FA0] px-4 py-10 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#DAB8E6]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute right-16 bottom-16 h-40 w-40 rotate-12 rounded-[2rem] border border-white/15" />
          <div className="absolute left-12 top-1/3 h-24 w-24 rotate-45 border border-white/20" />
          <div className="absolute right-1/4 top-24 h-20 w-20 rounded-full border border-white/20" />
        </div>
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-[28px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm">
            <div className="bg-white px-6 py-6 md:px-8">
              <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-white shadow-md ring-4 ring-[#E7D8EE]">
                    <Image
                      src="/wie_logo.png"
                      alt="Logo IEEE Women in Engineering Universidad de los Andes"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7C2D92]">
                      Trivia STEM
                    </p>
                    <h1 className="text-2xl font-bold text-[#5D1A78] md:text-3xl">
                      Resultado final
                    </h1>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F4ECF7] px-4 py-3 text-center text-[#5D1A78] shadow-sm">
                  <p className="text-sm font-medium">Puntaje</p>
                  <p className="text-3xl font-extrabold">{puntaje}/{preguntas.length}</p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="mb-6 h-3 w-full overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-white" style={{ width: `${progreso}%` }} />
              </div>

              <div className="rounded-[24px] bg-white p-6 text-[#3B2344] shadow-lg">
                <h2 className="mb-3 text-xl font-bold">¡Muy bien!</h2>
                <p className="mb-4 text-base leading-7 text-slate-700">
                  Esta trivia resalta aportes de mujeres que transformaron la ciencia, la tecnología,
                  la ingeniería y las matemáticas. Su trabajo abrió caminos para nuevas generaciones.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-[#F7F1FA] p-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#7C2D92]">Mensaje</p>
                    <p className="mt-2 text-slate-700">
                      Cada avance cuenta, y muchas de estas contribuciones siguen presentes en la vida diaria.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F1FA] p-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#7C2D92]">Inspiración</p>
                    <p className="mt-2 text-slate-700">
                      STEM también es creatividad, liderazgo, descubrimiento e impacto social.
                    </p>
                  </div>
                </div>

                <button
                  onClick={reiniciar}
                  className="mt-6 inline-flex rounded-2xl bg-[#7C2D92] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:bg-[#69247B]"
                >
                  Volver a intentar
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#5D1A78] via-[#6F2388] to-[#8B3FA0] px-4 py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-8 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#DAB8E6]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-12 top-28 h-28 w-28 rotate-12 rounded-[2rem] border border-white/15" />
        <div className="absolute left-10 top-1/4 h-24 w-24 rotate-45 border border-white/20" />
        <div className="absolute right-1/4 bottom-24 h-16 w-16 rounded-full border border-white/20" />
        <div className="absolute left-1/2 top-16 h-px w-40 -translate-x-1/2 bg-white/20" />
        <div className="absolute left-1/2 bottom-20 h-px w-56 -translate-x-1/2 bg-white/20" />
      </div>
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-[30px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm">
          <div className="bg-white px-6 py-6 md:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-white shadow-md ring-4 ring-[#E7D8EE]">
                  <Image
                    src="/wie_logo.png"
                    alt="Logo IEEE Women in Engineering Universidad de los Andes"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7C2D92]">
                    IEEE WIE Uniandes
                  </p>
                  <h1 className="text-2xl font-extrabold text-[#5D1A78] md:text-4xl">
                    Trivia: Mujeres en STEM
                  </h1>
                  <p className="mt-1 max-w-2xl text-sm text-slate-600 md:text-base">
                    Pon a prueba tus conocimientos sobre cultura, historia e impacto de mujeres en ciencia y tecnología.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F4ECF7] px-5 py-4 text-[#5D1A78] shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em]">Puntaje actual</p>
                <p className="mt-1 text-3xl font-extrabold">{puntaje}</p>
              </div>
            </div>
          </div>

          <div className="px-6 pb-8 pt-6 md:px-8">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-white/90">
                  Pregunta {indice + 1} de {preguntas.length}
                </p>
                <p className="mt-1 text-sm text-white/70">
                  Selecciona una opción y descubre un dato curioso al responder.
                </p>
              </div>
              <div className="w-full max-w-xs">
                <div className="mb-2 flex justify-between text-xs font-semibold uppercase tracking-wide text-white/80">
                  <span>Progreso</span>
                  <span>{Math.round(((indice + 1) / preguntas.length) * 100)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-300"
                    style={{ width: `${((indice + 1) / preguntas.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-6 shadow-xl md:p-8">
              <div className="mb-6 rounded-2xl bg-[#F8F3FA] p-5">
                <h2 className="text-xl font-bold text-[#4C145F] md:text-2xl">{actual.pregunta}</h2>
              </div>

              <div className="grid gap-4">
                {actual.opciones.map((opcion, i) => {
                  const esCorrecta = i === actual.correcta;
                  const esSeleccionada = i === seleccion;

                  let estilos =
                    "w-full rounded-2xl border px-4 py-4 text-left text-base font-medium transition-all duration-200 ";

                  if (seleccion === null) {
                    estilos += "border-[#D9C2E2] bg-white hover:-translate-y-[1px] hover:border-[#A14CB3] hover:bg-[#FBF7FD]";
                  } else if (esCorrecta) {
                    estilos += "border-emerald-500 bg-emerald-50 text-emerald-900";
                  } else if (esSeleccionada) {
                    estilos += "border-rose-400 bg-rose-50 text-rose-900";
                  } else {
                    estilos += "border-slate-200 bg-slate-50 text-slate-500";
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => responder(i)}
                      disabled={seleccion !== null}
                      className={estilos}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2E6F6] text-sm font-bold text-[#7C2D92]">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span>{opcion}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {seleccion !== null && (
                <div className="mt-6 rounded-2xl border border-[#E7D8EE] bg-[#FCFAFD] p-5">
                  <p className="text-base font-semibold text-[#5D1A78]">
                    {seleccion === actual.correcta ? "¡Correcto!" : `Incorrecto. La respuesta correcta era: ${actual.opciones[actual.correcta]}`}
                  </p>
                  <p className="mt-2 leading-7 text-slate-700">{actual.dato}</p>

                  <button
                    onClick={siguiente}
                    className="mt-4 inline-flex rounded-2xl bg-[#7C2D92] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:bg-[#69247B]"
                  >
                    {indice + 1 < preguntas.length ? "Siguiente pregunta" : "Ver resultado"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
