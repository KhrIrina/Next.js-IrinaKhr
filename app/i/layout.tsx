import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main style={{ backgroundColor: "grey", color: "white", minHeight: "100vh" }}>
      {children}
    </main>
  );
}