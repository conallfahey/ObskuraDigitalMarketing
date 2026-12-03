import { useEffect, useRef, useState } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { askConcierge } from "@/lib/api";
import { BUSINESS } from "@/lib/site";

const INTRO =
  "Hi there — I'm the Vatos concierge. How can I help? Tell me what you're thinking of painting, or ask me what it might cost.";

const CHIPS = ["Interior repaint", "Exterior", "Kitchen cabinets", "What will it cost?"];

// The thread opens itself a few seconds after someone lands, unless they have
// already opened or dismissed it themselves.
const AUTO_OPEN_DELAY = 4000;

export default function ChatWidget() {
  const requestId = useRef(null);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: INTRO }]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [booked, setBooked] = useState(false);
  const endRef = useRef(null);
  const touchedRef = useRef(false);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);

  // Greet the visitor unprompted.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!touchedRef.current) setOpen(true);
    }, AUTO_OPEN_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  function toggle() {
    touchedRef.current = true;
    setOpen((value) => !value);
  }

  function dismiss() {
    touchedRef.current = true;
    setOpen(false);
  }

  async function send(text) {
    const content = text.trim();
    if (!content || sending) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setSending(true);
    try {
      requestId.current ??= crypto.randomUUID();
      const result = await askConcierge({
        requestId: requestId.current,
        data: { messages: next.slice(-20) },
      });
      setMessages([...next, { role: "assistant", content: result.reply }]);
      if (result.booked) setBooked(true);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: `Something dropped on my end. Call ${BUSINESS.phone} and Cesar will pick up.`,
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {open && (
        <div className="rise fixed bottom-24 right-4 z-50 flex h-[min(600px,72vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.4rem] border border-border/70 bg-background shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)]">
          {/* Thread header */}
          <div className="flex items-center gap-3 border-b border-border/60 bg-card px-4 py-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-extrabold text-accent-foreground">
              V
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-semibold tracking-[-0.01em] text-foreground">
                Vatos Painting
              </p>
              <p className="flex items-center gap-1.5 text-[0.66rem] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Usually replies in a minute
              </p>
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close the conversation"
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-2 overflow-y-auto px-3.5 py-4" aria-live="polite">
            {messages.map((message, index) => {
              const mine = message.role === "user";
              return (
                <div key={index} className={mine ? "flex justify-end" : "flex justify-start"}>
                  <p
                    className={
                      mine
                        ? "max-w-[82%] rounded-[1.15rem] rounded-br-md bg-primary px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-primary-foreground"
                        : "max-w-[86%] rounded-[1.15rem] rounded-bl-md border border-border/60 bg-card px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-foreground"
                    }
                  >
                    {message.content}
                  </p>
                </div>
              );
            })}

            {sending && (
              <div className="flex justify-start">
                <span className="flex items-center gap-1 rounded-[1.15rem] rounded-bl-md border border-border/60 bg-card px-3.5 py-3">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: `${dot * 140}ms` }}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="sr-only">Typing</span>
                </span>
              </div>
            )}

            {booked && (
              <div className="flex justify-center pt-1">
                <p className="rounded-full border border-accent/60 bg-accent/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.1em] text-foreground">
                  Request saved &middot; Cesar will call
                </p>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 px-3.5 pb-3">
              {CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => send(chip)}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[0.68rem] text-muted-foreground transition hover:border-accent hover:text-foreground"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border/60 bg-card px-3 py-2.5"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Message"
              aria-label="Message"
              maxLength={1500}
              className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-accent"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:bg-accent hover:text-accent-foreground disabled:opacity-30"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close the conversation" : "Message Vatos Painting"}
        className="fixed bottom-5 right-4 z-50 flex h-14 items-center gap-2.5 rounded-full bg-primary px-5 text-primary-foreground shadow-[0_14px_36px_-8px_rgba(0,0,0,0.5)] transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:block">
          {open ? "Close" : "Message us"}
        </span>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
