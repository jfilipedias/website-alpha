import { ClientLogos } from "@/components/client-logos";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <div className="flex-1 bg-background font-sans">
      <Header />
      <main>
        <section id="omega" className="min-h-svh px-6 pt-44">
          <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-tight text-product">
            Ômega
          </h1>
        </section>
        <ClientLogos />
        <section
          id="recursos"
          className="min-h-svh bg-surface-muted px-6 pt-44"
        >
          <h2 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight">
            Recursos
          </h2>
        </section>
      </main>
      <Footer />
    </div>
  );
}
