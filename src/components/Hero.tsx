'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Code, Palette, Gauge } from "lucide-react"

export function Hero() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Built on Next.js 15 with App Router for optimal performance"
    },
    {
      icon: Code,
      title: "TypeScript Ready",
      description: "Full TypeScript support with strict type checking enabled"
    },
    {
      icon: Palette,
      title: "Beautiful UI",
      description: "Pre-configured with TailwindCSS v4 and shadcn/ui components"
    },
    {
      icon: Gauge,
      title: "Developer Experience",
      description: "Includes ESLint, Prettier, and modern development tools"
    }
  ]

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32 border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Build Modern Web Apps
            <span className="block text-slate-600 dark:text-slate-400">
              with Confidence
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400">
            A powerful Next.js starter kit with TypeScript, TailwindCSS v4, shadcn/ui, and lucide-react. Everything you need to build production-ready web applications.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg">
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              View Docs
            </Button>
          </div>

          <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
            Open source • MIT License • Fully customizable
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Carefully selected technologies for modern web development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                        <Icon className="w-6 h-6 text-slate-900 dark:text-slate-50" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Modern Tech Stack
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Built with the latest and greatest technologies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: "Next.js 15", version: "Latest" },
              { name: "React 19", version: "Latest" },
              { name: "TypeScript", version: "5.7+" },
              { name: "TailwindCSS", version: "4.0+" },
              { name: "shadcn/ui", version: "Latest" },
              { name: "lucide-react", version: "Latest" }
            ].map((tech) => (
              <Card key={tech.name}>
                <CardHeader>
                  <CardTitle className="text-base">{tech.name}</CardTitle>
                  <CardDescription>{tech.version}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="mx-auto max-w-2xl bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-50 dark:to-slate-100 rounded-lg p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white dark:text-slate-900">
            Ready to get started?
          </h2>
          <p className="text-lg text-slate-200 dark:text-slate-700 mb-8">
            Clone the repository and start building your next great project today.
          </p>
          <Button size="lg" variant="outline" className="dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200 bg-white text-slate-900 hover:bg-slate-100">
            Get Started Now
          </Button>
        </div>
      </section>
    </main>
  )
}
