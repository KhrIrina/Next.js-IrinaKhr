import Link from "next/link";

export default function Page() {
  return (
    <main
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        minHeight: "100vh",
      }}
    >
     <h1
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          margin: 0,
        }}
      >
        Ирина Храковская
      </h1>
      
<Link
  href="/i/am/designer"
  style={{
    height: "32px",
    padding: "0 16px",
    fontSize: "16px",
    backgroundColor: "black",
    color: "white",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
  }}
>
  designer
</Link>

      <Link
        href="/i/am/engineer"
        style={{
          fontSize: "16px",
          color: "black",
          textDecoration: "underline",
        }}
      >
        engineer
      </Link>
    </main>
  );
}