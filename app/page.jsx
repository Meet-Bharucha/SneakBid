export default function Page() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-balance">Sneaker Bidding Website (MERN)</h1>
        <p className="text-sm text-muted-foreground">
          This is a preview wrapper. The full-stack app lives in the{" "}
          <code className="px-1 py-0.5 rounded bg-muted">backend/</code> and{" "}
          <code className="px-1 py-0.5 rounded bg-muted">frontend/</code> folders.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-card p-4 space-y-2">
          <h2 className="font-semibold text-lg">Backend</h2>
          <p className="text-sm text-muted-foreground">
            Node.js + Express + MongoDB (Mongoose) with JWT auth, roles, auctions, bids, and socket.io.
          </p>
          <ul className="list-disc pl-5 text-sm">
            <li>
              Edit env: <code className="px-1 py-0.5 rounded bg-muted">backend/.env</code> (see{" "}
              <code className="px-1 py-0.5 rounded bg-muted">.env.example</code>)
            </li>
            <li>
              Seed roles/admin: <code className="px-1 py-0.5 rounded bg-muted">npm run seed</code>
            </li>
            <li>
              Dev: <code className="px-1 py-0.5 rounded bg-muted">npm run dev</code> on port 5000
            </li>
            <li>
              Admin login: <span className="font-medium">admin</span> / <span className="font-medium">Admin@123</span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border bg-card p-4 space-y-2">
          <h2 className="font-semibold text-lg">Frontend</h2>
          <p className="text-sm text-muted-foreground">
            React (Vite) + Tailwind + Framer Motion with immersive, modern UI and smooth animations.
          </p>
          <ul className="list-disc pl-5 text-sm">
            <li>
              Dev: <code className="px-1 py-0.5 rounded bg-muted">npm run dev</code> on port 5173
            </li>
            <li>
              Configured to call API at <code className="px-1 py-0.5 rounded bg-muted">http://localhost:5000/api</code>
            </li>
            <li>
              Pages: Home, Auctions, Auction Detail (live), Login/Register, Create Listing, Dashboard, Admin Panel
            </li>
          </ul>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4">
        <h3 className="font-semibold">Quick Start</h3>
        <ol className="list-decimal pl-5 text-sm mt-2 space-y-1">
          <li>
            Backend: copy <code className="px-1 py-0.5 rounded bg-muted">backend/.env.example</code> to{" "}
            <code className="px-1 py-0.5 rounded bg-muted">backend/.env</code>, then{" "}
            <code className="px-1 py-0.5 rounded bg-muted">npm i</code>,{" "}
            <code className="px-1 py-0.5 rounded bg-muted">npm run seed</code>,{" "}
            <code className="px-1 py-0.5 rounded bg-muted">npm run dev</code>
          </li>
          <li>
            Frontend: <code className="px-1 py-0.5 rounded bg-muted">npm i</code>,{" "}
            <code className="px-1 py-0.5 rounded bg-muted">npm run dev</code>
          </li>
          <li>
            Open the frontend at <code className="px-1 py-0.5 rounded bg-muted">http://localhost:5173</code>
          </li>
        </ol>
      </section>

      <footer className="text-xs text-muted-foreground">
        Note: The v0 preview does not run the Node server. Use local dev to experience live auctions and APIs.
      </footer>
    </main>
  )
}
