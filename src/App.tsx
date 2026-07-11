import { useState } from "react";
import { Spin } from "./spin";
import type { SpinVariant } from "./spin";
import "./App.css";

const VARIANTS: SpinVariant[] = ["grid", "orbit", "ring", "spiral", "pulse", "scatter", "matrix"];

function usageSnippet(variant: SpinVariant) {
  return `<Spin variant="${variant}" size={48} speed={1.6} color="auto" interactive />`;
}

function App() {
  const [copied, setCopied] = useState<SpinVariant | null>(null);

  const copy = async (variant: SpinVariant) => {
    await navigator.clipboard.writeText(usageSnippet(variant));
    setCopied(variant);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <main className="demo">
      <header className="demo__header">
        <h1>spinnerkit</h1>
        <p>A motion system for spinning UI, not a single loader. Hover a card to reverse it, click to speed it up.</p>
      </header>

      <section className="demo__grid">
        {VARIANTS.map((variant) => (
          <article key={variant} className="demo__card">
            <div className="demo__stage">
              <Spin variant={variant} size={56} interactive />
            </div>
            <h2>{variant}</h2>
            <button className="demo__copy" onClick={() => copy(variant)}>
              {copied === variant ? "Copied" : "Copy usage"}
            </button>
            <pre className="demo__code">
              <code>{usageSnippet(variant)}</code>
            </pre>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
