"use client";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import { cn } from "@/lib/utils";

// react-markdown v9 has no `breaks` prop: turn single newlines in text into <br>.
function remarkHardBreaks() {
  type Node = { type?: string; value?: string; children?: Node[] };
  const walk = (node: Node) => {
    if (!Array.isArray(node.children)) return;
    const out: Node[] = [];
    for (const child of node.children) {
      if (child.type === "text" && typeof child.value === "string" && child.value.includes("\n")) {
        child.value.split("\n").forEach((part, i) => {
          if (i > 0) out.push({ type: "break" });
          if (part !== "") out.push({ type: "text", value: part });
        });
      } else {
        walk(child);
        out.push(child);
      }
    }
    node.children = out;
  };
  return (tree: Node) => walk(tree);
}

export default function MathText({
  children,
  className,
  breaks = false,
}: {
  children: string;
  className?: string;
  breaks?: boolean;
}) {
  return (
    <div className={cn("prose-lesson break-words text-[15px] text-slate-700 dark:text-slate-200", className)}>
      <ReactMarkdown
        remarkPlugins={[...(breaks ? [remarkHardBreaks] : []), remarkMath, remarkGfm]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
        components={{
          a: (props) => (
            <a
              {...props}
              target="_blank"
              rel="noreferrer"
              className="text-orange underline"
            />
          ),
          table: (props) => (
            <div className="my-3 overflow-x-auto">
              <table className="w-full border-collapse text-sm" {...props} />
            </div>
          ),
          th: (props) => (
            <th
              className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 text-start font-semibold"
              {...props}
            />
          ),
          td: (props) => (
            <td className="border border-slate-200 dark:border-slate-700 px-2 py-1.5 align-top" {...props} />
          ),
          code: (props) => (
            <code
              className="rounded bg-slate-100 dark:bg-slate-800 px-1 py-0.5 text-[13px] text-navy dark:text-slate-100"
              {...props}
            />
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
