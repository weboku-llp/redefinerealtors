
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import PropertyDetail from "@/components/property-detail";
import SahuPearlPropertyPage from "@/components/sahu-pearl-property-page";
import { properties, getPropertyBySlug } from "@/data/property-data";

export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: property.fullTitle,
    description: property.description,
    openGraph: {
      title: property.fullTitle,
      description: property.description,
      images: [property.image],
    },
  };
}

async function PropertyPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();


  if (slug === "sahu-pearl") {

    return <SahuPearlPropertyPage property={property} />;

  }
  return (
    <>
      <PropertyDetail property={property} />
    </>
  );
}

export default function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <SiteHeader />

      <Suspense
        fallback={
          <main
            style={{
              minHeight: "60vh",
              display: "grid",
              placeItems: "center",
              color: "#29382f",
            }}
          >
            Loading property details...
          </main>
        }
      >
        <PropertyPageContent params={params} />
      </Suspense>
    </>
  );
}
