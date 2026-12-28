const fineLines =
  "[filter:drop-shadow(0_0_0_var(--gray-950))_drop-shadow(0_0_0_var(--gray-950))]";

const clients = [
  ["Gamane Fitness", "gamane.svg", "w-44", fineLines],
  ["Okey Store", "okey-store.svg", "w-24"],
  ["Hand Lace", "hand-lace.png", "w-48"],
  ["Jacris Kids", "jacris.svg", "w-22"],
  ["La’Rosy Intimates", "larosy.svg", "w-32"],
  ["Sand Blue", "sand-blue.webp", "w-36"],
  ["TLF", "tlf.svg", "w-14"],
  ["Thays & Thamires Moda Íntima", "thays-thamires.svg", "w-40"],
  ["Viva Palhano", "viva-palhano-mask.webp", "w-44", fineLines],
];

export function ClientLogos() {
  return (
    <section
      aria-label="Nossos clientes"
      className="mx-auto max-w-6xl py-10 sm:py-14"
    >
      <div className="group overflow-hidden motion-safe:mask-[linear-gradient(to_right,transparent,black_10%_90%,transparent)] motion-reduce:overflow-x-auto">
        <div className="flex w-max motion-safe:animate-[client-logos_54s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-[clamp(2.5rem,6vw,5rem)] px-[clamp(1.25rem,3vw,2.5rem)] motion-reduce:aria-hidden:hidden"
            >
              {clients.map(([name, file, width, contrast = ""]) => (
                <li key={file} className={`h-14 ${width} ${contrast}`}>
                  <span
                    className="block size-full bg-foreground mask-center mask-no-repeat mask-[100%_auto]"
                    style={{
                      maskImage: `url(/clientes/${file})`,
                    }}
                  />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
