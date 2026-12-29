import HomepageContent from "@/components/HomepageContent";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) {
  const category = (await searchParams).category;

  return <HomepageContent category={category} />;
}
