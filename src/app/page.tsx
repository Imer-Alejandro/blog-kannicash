export default function Home() {
  return (
    <div
      className="min-h-dvh relative flex items-center justify-center overflow-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        backgroundColor: "#f0f7fc",
        backgroundImage: `
          linear-gradient(rgba(15,108,143,0.10) 1px, transparent 1px),
          linear-gradient(90deg, rgba(15,108,143,0.10) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      {/* Glow azul central */}
      <div
        className="pointer-events-none absolute"
        style={{
          width: "700px",
          height: "500px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -58%)",
          background:
            "radial-gradient(ellipse at center, rgba(147,210,240,0.72) 0%, rgba(173,220,245,0.48) 35%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      {/* Glow sutil inferior */}
      <div
        className="pointer-events-none absolute"
        style={{
          width: "500px",
          height: "260px",
          bottom: "-40px",
          left: "50%",
          transform: "translateX(-50%)",
          background:
            "radial-gradient(ellipse at center, rgba(100,185,230,0.28) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 flex flex-col items-center text-center px-6 py-20 max-w-md mx-auto">
        {/* Badge */}
        <span
          className="mb-5 inline-block text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full"
          style={{
            background: "rgba(15,108,143,0.10)",
            border: "1px solid rgba(15,108,143,0.22)",
            color: "#0a5a7a",
          }}
        >
          🚧 Blog en desarrollo
        </span>

        {/* Logo */}
        <h1
          className="text-5xl font-extrabold tracking-tight mb-2"
          style={{ color: "#0a3d5c" }}
        >
          Kanni<span style={{ color: "#0F6C8F" }}>cash</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-lg font-bold mb-2" style={{ color: "#0a3d5c" }}>
          Estamos trabajando en algo increíble
        </p>
        <p
          className="text-sm leading-relaxed mb-8"
          style={{ color: "#3a7a96" }}
        >
          El portal está en construcción. Mientras tanto, puedes visitar
          nuestra página principal.
        </p>

        {/* Botón — aquí estaba el <a faltante */}
        <a
          href="https://kannicash.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white text-sm font-bold px-7 py-3.5 rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
          style={{
            background: "#0F6C8F",
            boxShadow: "0 8px 28px rgba(15,108,143,0.38)",
          }}
        >
          <svg
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
          </svg>
          Visitar kannicash.com
        </a>
      </main>
    </div>
  );
}