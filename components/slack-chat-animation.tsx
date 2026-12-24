"use client"

import { useState, useEffect, useRef } from "react"

interface Message {
  id: number
  sender: "client" | "team"
  text: string
}

const messages: Message[] = [
  { id: 1, sender: "team", text: "How can we help you today?" },
  { id: 2, sender: "client", text: "Books are closed for November. When can we see the reporting package?" },
  { id: 3, sender: "team", text: "You'll have it within 48 hours." },
]

export function SlackChatAnimation() {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          startAnimation()
        }
      },
      { threshold: 0.4 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  const startAnimation = () => {
    setTimeout(() => {
      setVisibleMessages([1])
    }, 500)

    setTimeout(() => {
      setIsTyping(true)
    }, 1500)

    setTimeout(() => {
      setIsTyping(false)
      setVisibleMessages([1, 2])
    }, 2800)

    setTimeout(() => {
      setIsTyping(true)
    }, 3500)

    setTimeout(() => {
      setIsTyping(false)
      setVisibleMessages([1, 2, 3])
    }, 4800)
  }

  return (
    <section className="py-20 md:py-28 bg-[#0f0f0f]" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-[1.1]">
              We keep it tight{" "}
              <br />
              via Slack.
            </h2>
            <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-md">
              You get a dedicated Slack channel and a reply the same day. Monthly reporting packages land within 48
              hours of close, and financial statements within 3–7 days. Strategy calls are monthly on Starter and
              weekly on Growth and Scale.
            </p>
          </div>

          {/* Right side - Chat bubbles container */}
          <div className="relative flex justify-center">


            {/* Chat bubbles container */}
            <div className="relative w-full max-w-md space-y-4 py-8">
              {messages.map((message) => {
                const isVisible = visibleMessages.includes(message.id)
                const isTeam = message.sender === "team"

                return (
                  <div
                    key={message.id}
                    className={`flex transition-all duration-500 ease-out ${isTeam ? "justify-start" : "justify-end"} ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none h-0 overflow-hidden"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-5 py-3 ${
                        isTeam
                          ? "bg-white/10 text-white rounded-2xl rounded-bl-sm"
                          : "bg-white/20 text-white rounded-2xl rounded-br-sm"
                      }`}
                    >
                      <p className="text-base leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                )
              })}

              {/* Typing indicator */}
              <div
                className={`flex justify-start transition-all duration-300 ${
                  isTyping ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 h-0 overflow-hidden"
                }`}
              >
                <div className="bg-white/10 px-5 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full bg-white/40 animate-bounce"
                      style={{ animationDelay: "0ms", animationDuration: "0.6s" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-white/40 animate-bounce"
                      style={{ animationDelay: "150ms", animationDuration: "0.6s" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-white/40 animate-bounce"
                      style={{ animationDelay: "300ms", animationDuration: "0.6s" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
