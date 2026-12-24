import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceContent from "@/components/sections/ServiceContent";
import { services, serviceHref } from "@/data/services";
import { serviceTexts } from "@/data/serviceTexts";
import { SITE_URL, SITE_NAME, COMPANY, OPEN_GRAPH_BASE, AREA_SERVED } from "@/lib/site";

// Podstrony usług (seo.md, punkt 3.2). Eksport statyczny wymaga pełnej listy adresów przy buildzie
// i przynajmniej jednej usługi: przy pustej liście Next przerywa build.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function getService(slug: string) {
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return { service, text: serviceTexts[service.slug], url: `${SITE_URL}${serviceHref(service.slug)}` };
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { text, url } = getService((await params).slug);
  return {
    title: text.title,
    description: text.description,
    keywords: text.keywords,
    alternates: { canonical: url },
    // og:title and og:description are filled in by Next from title and description.
    openGraph: { ...OPEN_GRAPH_BASE, url },
  };
}

export default async function ServicePage({ params }: Props) {
  const { service, text, url } = getService((await params).slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.label,
      serviceType: text.serviceType,
      description: text.description,
      url: `${url}/`,
      provider: {
        "@type": "ProfessionalService",
        name: SITE_NAME,
        legalName: COMPANY.name,
        url: SITE_URL,
        telephone: "+48737535554",
      },
      areaServed: AREA_SERVED,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Oferta", item: `${SITE_URL}/oferta/` },
        { "@type": "ListItem", position: 3, name: service.label, item: `${url}/` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceContent slug={service.slug} />
    </>
  );
}
