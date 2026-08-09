"use client";

import { useState } from "react";

type Service = {
  id: number;
  name: string;
  url: string;
  status: "online" | "offline";
  responseTime: number;
  uptime: number;
};

const initialServices: Service[] = [
  {
    id: 1,
    name: "Pulseforge API",
    url: "https://api.pulseforge.dev",
    status: "online",
    responseTime: 142,
    uptime: 99.98,
  },
  {
    id: 2,
    name: "Production Website",
    url: "https://pulseforge.dev",
    status: "online",
    responseTime: 81,
    uptime: 100,
  },
  {
    id: 3,
    name: "Authentication Service",
    url: "https://auth.pulseforge.dev",
    status: "online",
    responseTime: 96,
    uptime: 99.94,
  },
];

export default function Home() {
  const [services, setServices] = useState(initialServices);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const onlineServices = services.filter(
    (service) => service.status === "online",
  ).length;

  const addService = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !url.trim()) return;

    const newService: Service = {
      id: Date.now(),
      name: name.trim(),
      url: url.trim(),
      status: "online",
      responseTime: 0,
      uptime: 100,
    };

    setServices((current) => [...current, newService]);
    setName("");
    setUrl("");
    setShowModal(false);
  };

  return (
    <main className="min-h-screen bg-[#07090d] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute bottom-[-300px] right-[-200px] h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[140px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 bg-[#07090d]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black font-bold">
              P
            </div>

            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                Pulseforge
              </h1>
              <p className="text-xs text-zinc-500">
                Application health monitoring
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            + Add Service
          </button>
        </div>
      </nav>

      {/* Dashboard */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-medium text-blue-400">
            INFRASTRUCTURE OVERVIEW
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Know what&apos;s running.
            <br />
            <span className="text-zinc-500">Know what&apos;s failing.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-zinc-400">
            Pulseforge monitors your applications, tracks response times, and
            detects service failures from one simple dashboard.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-zinc-500">Services</p>
            <p className="mt-2 text-3xl font-bold">{services.length}</p>
            <p className="mt-2 text-sm text-zinc-500">being monitored</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-zinc-500">Online</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">
              {onlineServices}
            </p>
            <p className="mt-2 text-sm text-emerald-400">
              All systems operational
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-zinc-500">Incidents</p>
            <p className="mt-2 text-3xl font-bold">0</p>
            <p className="mt-2 text-sm text-zinc-500">in the last 24 hours</p>
          </div>
        </div>

        {/* Services */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Monitored services</h3>
            <p className="mt-1 text-sm text-zinc-500">
              Real-time application health
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                    </span>

                    <h4 className="font-semibold">{service.name}</h4>
                  </div>

                  <p className="mt-3 text-sm text-zinc-500">{service.url}</p>
                </div>

                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  ONLINE
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-600">
                    Response
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {service.responseTime}
                    <span className="ml-1 text-sm font-normal text-zinc-500">
                      ms
                    </span>
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-600">
                    Uptime
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {service.uptime}
                    <span className="ml-1 text-sm font-normal text-zinc-500">
                      %
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-zinc-600">
          Pulseforge · Built for developers · Powered by Zerops
        </div>
      </section>

      {/* Add Service Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1016] p-7 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-xl font-semibold">Add a service</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Start monitoring an application endpoint.
              </p>
            </div>
            <form onSubmit={addService} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Service name
                </label>

                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="My API"
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition placeholder:text-zinc-700 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-400">URL</label>

                <input
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://example.com"
                  type="url"
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition placeholder:text-zinc-700 focus:border-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-white/10 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                  Add Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
