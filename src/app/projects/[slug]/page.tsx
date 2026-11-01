import { notFound } from "next/navigation";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import { Github, ExternalLink, ArrowLeft, Layers, Code, Zap, Sparkles } from "@/components/ui/Icons";
import Link from "next/link";
import { CursorController } from "@/components/ui/CursorController";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div style={{ cursor: "auto" }}>
      <CursorController />
      <main className="min-h-screen bg-[#0B0C10] pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* BACK LINK */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-[#FF7138] transition-colors mb-12 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        {/* HERO */}
        <div className="mb-16">
          <h1 className="text-display text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
            {project.title}
          </h1>
          <p className="text-body text-xl text-[#A1A1AA] leading-relaxed max-w-2xl">
            {project.overview}
          </p>
        </div>

        {/* IMAGE */}
        <div className="relative aspect-video rounded-3xl overflow-hidden bg-[#171A22] border border-[#2A2E3B] mb-16">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* CONTENT GRID */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* LEFT: MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-display text-2xl font-bold text-white mb-6">Development Approach</h2>
              <p className="text-body text-[#A1A1AA] leading-relaxed">
                {project.approach}
              </p>
            </div>

            <div>
              <h2 className="text-display text-2xl font-bold text-white mb-6">Key Features</h2>
              <ul className="space-y-4">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-body text-[#A1A1AA]">
                    <Sparkles className="w-5 h-5 text-[#FF7138] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.challenges.length > 0 && (
              <div>
                <h2 className="text-display text-2xl font-bold text-white mb-6">Development Challenges</h2>
                <ul className="space-y-4">
                  {project.challenges.map((challenge, i) => (
                    <li key={i} className="flex items-start gap-3 text-body text-[#A1A1AA]">
                      <Zap className="w-5 h-5 text-[#8B5CF6] shrink-0 mt-0.5" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* RIGHT: SIDEBAR */}
          <div className="space-y-8">
            <div className="bg-[#12141A] rounded-2xl p-8 border border-[#2A2E3B]">
              <h3 className="font-display font-bold text-white mb-6">Project Details</h3>

              <div className="space-y-6">
                <div>
                  <span className="block text-xs font-mono text-[#6B6E78] uppercase mb-1">Role</span>
                  <span className="text-white text-sm">{project.role}</span>
                </div>
                <div>
                  <span className="block text-xs font-mono text-[#6B6E78] uppercase mb-1">Year</span>
                  <span className="text-white text-sm">{project.year}</span>
                </div>
                <div>
                  <span className="block text-xs font-mono text-[#6B6E78] uppercase mb-1">Stack</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-md bg-[#191C24] text-[#A1A1AA] text-xs font-mono border border-[#2A2E3B]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#191C24] text-white text-sm font-medium border border-[#2A2E3B] hover:bg-[#FF7138] hover:border-[#FF7138] transition-all"
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FF7138] text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(255,113,56,0.3)] transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    </div>
    );
  }