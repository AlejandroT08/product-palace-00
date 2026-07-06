import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FilePlus2, FileEdit, LayoutDashboard, MessageSquareHeart, BookOpen } from "lucide-react";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VPC Non-Published Knowledge Tracker" },
      {
        name: "description",
        content:
          "Register, edit and review non-published knowledge products developed within VPC/IDB.",
      },
      { property: "og:title", content: "VPC Non-Published Knowledge Tracker" },
      {
        property: "og:description",
        content:
          "Register, edit and review non-published knowledge products developed within VPC/IDB.",
      },
    ],
  }),
  component: Index,
});

function Header() {
  return (
    <header className="bg-[#0b2a4a] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-white/70">IDB</p>
            <h1 className="truncate text-sm font-semibold sm:text-base">
              VPC Non-Published Knowledge Tracker
            </h1>
          </div>
        </div>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-bold text-[#0b2a4a]">
          DG
        </div>
      </div>
    </header>
  );
}

function ActionCard({
  icon: Icon,
  title,
  description,
  href,
  primary = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href?: string;
  primary?: boolean;
}) {
  const className = `group flex w-full flex-col items-center gap-3 rounded-xl border p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
    primary
      ? "border-[#0b2a4a] bg-[#0b2a4a] text-white"
      : "border-slate-200 bg-white text-slate-800"
  }`;

  const content = (
    <>
      <div
        className={`grid h-12 w-12 place-items-center rounded-lg ${
          primary ? "bg-white/10" : "bg-slate-100"
        }`}
      >
        <Icon className={`h-6 w-6 ${primary ? "text-white" : "text-[#0b2a4a]"}`} />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">{title}</p>
        <p className={`text-sm ${primary ? "text-white/80" : "text-slate-500"}`}>
          {description}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className}>
      {content}
    </button>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]/70">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </div>
      {children}
    </section>
  );
}

function DashboardToggle() {
  const options = [
    {
      id: "v2" as const,
      label: "New design (v2)",
      url: "https://id-preview--72512fcc-dda5-460e-885c-e0156b6446f0.lovable.app/v2",
    },
    {
      id: "current" as const,
      label: "Current dashboard",
      url: "https://product-palace-00.lovable.app",
    },
  ];
  const [active, setActive] = useState<"v2" | "current">("v2");
  const current = options.find((o) => o.id === active)!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setActive(o.id)}
              className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${
                active === o.id
                  ? "bg-[#0b2a4a] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#0b2a4a]"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <a
          href={current.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b2a4a] underline underline-offset-4 hover:opacity-80"
        >
          <LayoutDashboard className="h-4 w-4" />
          Open in new tab
        </a>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <iframe
          key={current.id}
          src={current.url}
          title={current.label}
          className="h-[70vh] w-full"
        />
      </div>
    </div>
  );
}

function Index() {

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Intro / description */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-10 text-center">
          <span className="inline-block rounded-full bg-[#0b2a4a]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]">
            VPC / IDB
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            A single place to register and explore VPC's non-published knowledge
          </h2>
          <p className="mt-3 text-base text-slate-600">
            This tool helps VPC/IDB teams keep track of knowledge products that haven't
            been formally published yet. Use it to <strong>register new products</strong>,{" "}
            <strong>update existing ones</strong>, and <strong>browse the repository</strong>{" "}
            of everything already captured across the division.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        {/* Section 1: Register products */}
        <Section
          eyebrow="Step 1"
          title="Register knowledge products"
          description="Add a new knowledge product to the tracker or update the details of one you have already registered."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <ActionCard
              icon={FilePlus2}
              title="New Knowledge Product"
              description="Register a new knowledge product"
              primary
            />
            <ActionCard
              icon={FileEdit}
              title="Edit Products"
              description="Update or complete previously registered products"
            />
          </div>
        </Section>

        {/* Section 2: Review */}
        <Section
          eyebrow="Step 2"
          title="Review the VPC repository"
          description="Explore the products already uploaded to the VPC dashboard. Switch between the two dashboard designs to compare them."
        >
          <DashboardToggle />
        </Section>


        {/* Feedback — de-emphasized */}
        <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-white/60 px-5 py-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <MessageSquareHeart className="h-5 w-5 shrink-0 text-slate-500" />
            <p className="text-sm text-slate-600">
              Have suggestions to improve this tool? We'd love to hear from you.
            </p>
          </div>
          <button
            type="button"
            className="text-sm font-semibold text-[#0b2a4a] underline underline-offset-4 hover:opacity-80"
          >
            Share feedback
          </button>
        </div>
      </main>
    </div>
  );
}
