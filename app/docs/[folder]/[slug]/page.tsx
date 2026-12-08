import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticle, docMetadata } from "../../DocArticle";
import { findDoc, getDocs, isFolder } from "@/lib/docs";

export const revalidate = 3600;

export async function generateStaticParams() {
  const docs = await getDocs();
  return docs
    .filter((doc) => doc.folder)
    .map((doc) => ({ folder: doc.folder as string, slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/docs/[folder]/[slug]">): Promise<Metadata> {
  const { folder, slug } = await params;
  if (!isFolder(folder)) return {};
  const doc = findDoc(await getDocs(), folder, slug);
  return doc ? docMetadata(doc) : {};
}

export default async function DocPage({
  params,
}: PageProps<"/docs/[folder]/[slug]">) {
  const { folder, slug } = await params;
  if (!isFolder(folder)) notFound();
  const docs = await getDocs();
  const doc = findDoc(docs, folder, slug);
  if (!doc) notFound();
  return <DocArticle doc={doc} docs={docs} />;
}
