import Header from "./header";
import { PageText } from "./motion";

/** One column of text, used by every page without a photo. */
export default function TextPage({
  title,
  current,
  children,
}: {
  title: string;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <PageText>
      <div className="mx-auto max-w-[720px] px-6 py-12 md:py-16">
        <Header current={current} />
        <main className="mt-20 md:mt-28">
          <h1 className="mb-10 text-[32px] font-medium leading-tight">{title}</h1>
          {children}
        </main>
      </div>
    </PageText>
  );
}
