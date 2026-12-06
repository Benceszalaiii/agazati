import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getMDXComponents } from "../../mdx-components";

export const generateStaticParams = generateStaticParamsFor("mdxPath");

export async function generateMetadata({ params }) {
  const { mdxPath } = await params;
  const { metadata } = await importPage(mdxPath);
  return metadata;
}

const Wrapper = getMDXComponents().wrapper;

export default async function Page(props) {
  const params = await props.params;
  const { default: MDXContent, toc, metadata } = await importPage(params.mdxPath);
  const isHome = !params.mdxPath?.length;

  return (
    <Wrapper
      toc={toc}
      metadata={metadata}
      className={isHome ? "study-home-frame" : "study-doc-frame"}
    >
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}
