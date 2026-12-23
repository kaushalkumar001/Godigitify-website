import React from "react";
import Image from "next/image";
import type { Project } from "../workData";

/** A project's real screenshot in a slim browser frame, or a branded card until there is one. */
export default function WorkPreview({ project, priority = false, large = false }: { project: Project; priority?: boolean; large?: boolean }) {
  if (!project.image) {
    return (
      <div className={`relative ${large ? "aspect-[1/0.66] lg:aspect-[1/0.42]" : "aspect-[1/0.66]"} overflow-hidden bg-[#47216B] text-white p-6 sm:p-10 flex flex-col justify-between`} aria-hidden>
        <Image src="/logo/GodigitifyCropWhite-logo.png" alt="" width={1414} height={366} className="w-28 sm:w-36 h-auto" />
        <div>
          <p className="text-[clamp(2.25rem,6vw,5rem)] font-medium tracking-tight leading-none text-balance">{project.name}</p>
          <p className="mt-3 text-base sm:text-lg text-[#C9B6F2]">{project.kind}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="border border-neutral-300 bg-white overflow-hidden">
      <div className="h-8 sm:h-9 px-3.5 flex items-center gap-3 border-b border-neutral-200 bg-[#F4F6F9]" aria-hidden>
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          ))}
        </span>
        <span className="text-xs text-neutral-600 truncate">{project.url?.replace(/^https:\/\/(www\.)?/, "")}</span>
      </div>
      <div className="relative aspect-[1/0.61] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.name} website home screen`}
          fill
          priority={priority}
          sizes={large ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}
