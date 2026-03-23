interface SplitTextOptions {
  type?: string;
  linesClass?: string;
}

export class SplitText {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  lines: HTMLElement[] = [];
  private originals: Array<{ el: HTMLElement; html: string }> = [];

  constructor(
    target: string | string[] | HTMLElement,
    options: SplitTextOptions = {}
  ) {
    const { type = "chars", linesClass = "" } = options;
    const types = type.split(",").map((t) => t.trim());
    const wantsChars = types.includes("chars");
    const wantsWords = types.includes("words");
    const wantsLines = types.includes("lines");

    const elements = this.resolveElements(target);
    elements.forEach((el) => {
      this.originals.push({ el, html: el.innerHTML });
      this.process(el, wantsChars, wantsWords, wantsLines, linesClass);
    });
  }

  private resolveElements(
    target: string | string[] | HTMLElement
  ): HTMLElement[] {
    if (typeof target === "string") {
      return Array.from(document.querySelectorAll<HTMLElement>(target));
    }
    if (Array.isArray(target)) {
      return target.flatMap((t) =>
        typeof t === "string"
          ? Array.from(document.querySelectorAll<HTMLElement>(t))
          : [t]
      );
    }
    return [target];
  }

  private process(
    el: HTMLElement,
    wantsChars: boolean,
    wantsWords: boolean,
    wantsLines: boolean,
    linesClass: string
  ) {
    const text = el.innerText.trim();
    el.innerHTML = "";

    const wordSpans: HTMLElement[] = [];

    text.split(/(\s+)/).forEach((part) => {
      if (/^\s+$/.test(part)) {
        el.appendChild(document.createTextNode(part));
        return;
      }
      if (!part) return;

      const wordSpan = document.createElement("span");
      wordSpan.style.display = "inline-block";

      if (wantsChars) {
        for (const char of part) {
          const charSpan = document.createElement("span");
          charSpan.style.display = "inline-block";
          charSpan.textContent = char;
          wordSpan.appendChild(charSpan);
          this.chars.push(charSpan);
        }
      } else {
        wordSpan.textContent = part;
      }

      el.appendChild(wordSpan);
      wordSpans.push(wordSpan);
      if (wantsWords) this.words.push(wordSpan);
    });

    if (wantsLines) {
      const lineMap = new Map<number, HTMLElement[]>();
      wordSpans.forEach((span) => {
        const top = span.offsetTop;
        if (!lineMap.has(top)) lineMap.set(top, []);
        lineMap.get(top)!.push(span);
      });

      [...lineMap.keys()]
        .sort((a, b) => a - b)
        .forEach((top) => {
          const group = lineMap.get(top)!;
          const lineDiv = document.createElement("div");
          lineDiv.style.cssText = "overflow:hidden;display:block;";
          if (linesClass) lineDiv.className = linesClass;
          el.insertBefore(lineDiv, group[0]);
          group.forEach((span) => lineDiv.appendChild(span));
          this.lines.push(lineDiv);
        });
    }
  }

  revert() {
    this.originals.forEach(({ el, html }) => {
      el.innerHTML = html;
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
    this.originals = [];
  }
}
