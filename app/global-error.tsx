"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
  retry,
}: {
  error: unknown;
  reset?: () => void;
  retry?: () => void;
}) {
  const handleRetry = retry ?? reset;

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          backgroundColor: "#FAF8F5",
          color: "#0F1B33",
        }}
      >
        <div
          style={{
            maxWidth: "480px",
            width: "100%",
            padding: "36px",
            borderRadius: "24px",
            border: "1px solid #E5DFD5",
            backgroundColor: "#FFFFFF",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#C8694A",
            }}
          >
            500 • Application Error
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontSize: "28px",
              lineHeight: 1.2,
              fontWeight: 700,
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              margin: "12px 0 0",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#475569",
            }}
          >
            An unexpected error occurred. Please try again or return to the
            homepage.
          </p>
          <div
            style={{
              marginTop: "28px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {handleRetry && (
              <button
                type="button"
                onClick={() => handleRetry()}
                style={{
                  borderRadius: "12px",
                  border: "none",
                  padding: "10px 18px",
                  fontSize: "14px",
                  fontWeight: 600,
                  backgroundColor: "#0F1B33",
                  color: "#FFFFFF",
                  cursor: "pointer",
                }}
              >
                Try again
              </button>
            )}
            <Link
              href="/"
              style={{
                borderRadius: "12px",
                border: "1px solid #D4CDC0",
                padding: "10px 18px",
                fontSize: "14px",
                fontWeight: 600,
                backgroundColor: "#FFFFFF",
                color: "#0F1B33",
                textDecoration: "none",
              }}
            >
              Return Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
