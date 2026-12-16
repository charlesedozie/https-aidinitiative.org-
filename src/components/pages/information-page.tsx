import { PageContent } from "@/components/accessibility/page-content";
import { Container } from "@/components/layout/container";
import type { InformationPageData } from "@/types/page";

interface InformationPageProps {
  page: InformationPageData;
}

export function InformationPage({ page }: InformationPageProps) {
  return (
    <PageContent pageTitle={page.title}>
      <div className="bg-[#F5F7F2] py-14 sm:py-20">
        <Container>
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#397052]">
              {page.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#173D2E] sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465B4F]">
              {page.introduction}
            </p>
          </div>
        </Container>
      </div>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="max-w-3xl space-y-10">
            {page.sections.map((section) => (
              <section key={section.heading} aria-labelledby={`${page.slug}-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h2
                  id={`${page.slug}-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-2xl font-bold text-[#173D2E]"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-base leading-8 text-[#465B4F]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-[#465B4F] marker:text-[#16734D]">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <aside className="h-fit rounded-2xl border border-[#DCE7DC] bg-[#F7FAF6] p-6" aria-label="Page information">
            <h2 className="text-sm font-bold text-[#173D2E]">About this page</h2>
            <p className="mt-3 text-sm leading-6 text-[#52665B]">
              This page is part of the AISVIP website proof of concept. Its content is structured for future WordPress content management.
            </p>
            {page.notice && (
              <p className="mt-4 border-t border-[#DCE7DC] pt-4 text-xs leading-5 text-[#52665B]">
                {page.notice}
              </p>
            )}
          </aside>
        </div>
      </Container>
    </PageContent>
  );
}
