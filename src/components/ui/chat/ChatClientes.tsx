"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../card"
import { Button } from "../button"
import { Input } from "../input"

import { ScrollArea } from "../scroll-area"
import {
  Search,
  Send,
  Sparkles,
  Building2,
  CircleCheck,
  CircleX
} from "lucide-react"

type Message = {
  id: number
  role: "user" | "assistant"
  content: string
}

type ResultCard = {
  title: string
  subtitle: string
  detail: string
  status: "approved" | "rejected" | "info"
}

const quickPrompts = [
  "Clientes similares a este perfil",
  "Créditos rechazados en sector retail",
  "Instituciones con match en construcción",
  "Razones frecuentes de rechazo",
  "Créditos aprobados recientemente"
]

const fallbackResults: ResultCard[] = [
  {
    title: "Cliente similar encontrado",
    subtitle: "Sector restaurantero · Aprobado",
    detail: "Match con Banorte, BBVA y Konfío. Monto aprobado: $850,000.",
    status: "approved"
  },
  {
    title: "Caso histórico comparable",
    subtitle: "Sector logística · Rechazado",
    detail:
      "Motivo principal: flujo insuficiente y documentación incompleta.",
    status: "rejected"
  },
  {
    title: "Instituciones con mejor match",
    subtitle: "Sector salud",
    detail:
      "Top match histórico: Santander, BanBajío y Hey Banco.",
    status: "info"
  }
]

const API_URL = "http://localhost:5000/chat"

export default function ChatHistoricoClientes() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hola, puedo ayudarte a consultar clientes históricos, créditos aprobados o rechazados, e instituciones financieras con mejor match según sector."
    }
  ])
  const [resultCards, setResultCards] = useState<ResultCard[]>([])

  const handleSend = async (text?: string) => {
    const finalText = (text ?? input).trim()
    if (!finalText || loading) return

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: finalText
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: finalText
        })
      })

      const data = await res.json()

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          data?.answer ||
          data?.error ||
          "No se pudo obtener una respuesta del servidor."
      }

      setMessages(prev => [...prev, assistantMessage])

      // Si luego tu backend regresa cards estructuradas, aquí las puedes usar.
      // Por ahora solo usa fallback opcional para algunas consultas.
      if (
        finalText.toLowerCase().includes("match") ||
        finalText.toLowerCase().includes("rechazad") ||
        finalText.toLowerCase().includes("aprobad")
      ) {
        setResultCards(fallbackResults)
      } else {
        setResultCards([])
      }
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "No pude conectarme con el backend. Revisa que Flask esté corriendo en http://localhost:5000."
      }

      setMessages(prev => [...prev, errorMessage])
      setResultCards([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm xl:col-span-3">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-zinc-900">
            <Sparkles className="h-4 w-4 text-sky-500" />
            Consultas rápidas
          </CardTitle>

          <p className="text-sm text-zinc-500">
            Explora historial de clientes y créditos.
          </p>
        </CardHeader>

        <CardContent className="space-y-2">
          {quickPrompts.map(prompt => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              disabled={loading}
              className="w-full rounded-2xl border border-zinc-200/60 bg-zinc-50 px-4 py-3 text-left text-sm text-zinc-700 transition hover:border-sky-200 hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {prompt}
            </button>
          ))}

       
        </CardContent>
      </Card>

      <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm xl:col-span-6">
        <CardHeader className="border-b border-zinc-100">
          <CardTitle className="text-base text-zinc-900">
            Chat estratégico
          </CardTitle>

          <p className="text-sm text-zinc-500">
            Consulta información histórica de clientes y créditos.
          </p>
        </CardHeader>

        <CardContent className="flex h-[620px] flex-col gap-4 p-4">
          <ScrollArea className="flex-1 pr-2">
            <div className="space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-3xl px-4 py-3 text-sm ${
                      message.role === "user"
                        ? "bg-sky-500 text-white"
                        : "border border-zinc-200 bg-zinc-50 text-zinc-800"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-500">
                    Buscando información estratégica...
                  </div>
                </div>
              )}

              {resultCards.length > 0 && (
                <div className="space-y-3">
                  {resultCards.map(item => (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm"
                    >
                      <div className="items-start justify-between gap-3 sm:flex">
                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            {item.title}
                          </div>

                          <div className="text-xs text-zinc-500">
                            {item.subtitle}
                          </div>
                        </div>

                        {item.status === "approved" && (
                          <div className="mt-2 flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700 sm:mt-0">
                            <CircleCheck className="h-3 w-3" />
                            Aprobado
                          </div>
                        )}

                        {item.status === "rejected" && (
                          <div className="mt-2 flex items-center gap-1 rounded-full bg-rose-50 px-2 py-1 text-xs text-rose-700 sm:mt-0">
                            <CircleX className="h-3 w-3" />
                            Rechazado
                          </div>
                        )}

                        {item.status === "info" && (
                          <div className="mt-2 flex items-center gap-1 rounded-full bg-sky-50 px-2 py-1 text-xs text-sky-700 sm:mt-0">
                            <Building2 className="h-3 w-3" />
                            Insight
                          </div>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-zinc-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="rounded-3xl border border-zinc-200 bg-white p-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                <Input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Pregunta sobre clientes, créditos o instituciones..."
                  className="rounded-2xl border-zinc-200 bg-zinc-50 pl-10"
                  onKeyDown={e => {
                    if (e.key === "Enter") handleSend()
                  }}
                  disabled={loading}
                />
              </div>

              <Button
                onClick={() => handleSend()}
                disabled={loading}
                className="rounded-2xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm xl:col-span-3">
        <CardHeader>
          <CardTitle className="text-base">
            Insights rápidos
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="text-xs text-zinc-400">
              Sector con mayor aprobación
            </div>
            <div className="text-sm font-semibold">
              Servicios profesionales
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="text-xs text-zinc-400">
              Motivo frecuente de rechazo
            </div>
            <div className="text-sm font-semibold">
              Flujo insuficiente
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="text-xs text-zinc-400">
              Instituciones con mejor match
            </div>
            <div className="text-sm font-semibold">
              BanBajío · Santander · BBVA
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}