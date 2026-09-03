import React, { cloneElement, Fragment, isValidElement, useEffect } from "react";
import { useLocation } from "wouter";

export function toMagneticNodes(node: React.ReactNode, isEm = false): React.ReactNode {
  if (typeof node === "string") {
    if (!node.trim()) return node;
    const chunks = node.split(/(\s+)/);
    return chunks.map((chunk, idx) => {
      if (/^\s+$/.test(chunk)) {
        return (
          <span
            key={idx}
            className="zoom-space"
            style={{ display: "inline-block", width: "0.35em" }}
          >
            {" "}
          </span>
        );
      }
      if (!chunk) return null;
      const chars = Array.from(chunk);
      return (
        <span
          key={idx}
          className="zoom-word-wrap"
          style={{ display: "inline-block", whiteSpace: "nowrap" }}
        >
          {chars.map((c, cIdx) => (
            <span
              key={cIdx}
              className={`zoom-char ${isEm ? "zoom-char--em" : ""}`}
            >
              {c}
            </span>
          ))}
        </span>
      );
    });
  }

  if (typeof node === "number") {
    const chars = Array.from(String(node));
    return (
      <span
        className="zoom-word-wrap"
        style={{ display: "inline-block", whiteSpace: "nowrap" }}
      >
        {chars.map((c, cIdx) => (
          <span key={cIdx} className={`zoom-char ${isEm ? "zoom-char--em" : ""}`}>
            {c}
          </span>
        ))}
      </span>
    );
  }

  if (isValidElement(node)) {
    const type = node.type;
    const typeName = typeof type === "string" ? type : (type as any)?.name || (type as any)?.displayName || "";
    const lower = typeName.toLowerCase();
    if (
      ["svg", "path", "circle", "rect", "line", "canvas", "input", "textarea", "select", "script", "style", "img", "video", "audio"].includes(
        lower
      )
    ) {
      return node;
    }

    const currentIsEm = isEm || lower === "em" || (node.props as any)?.className?.includes("is-em");
    const children = (node.props as any)?.children;
    if (children === undefined || children === null) {
      return node;
    }

    return cloneElement(
      node as React.ReactElement<any>,
      (node as React.ReactElement<any>).props,
      toMagneticNodes(children, currentIsEm)
    );
  }

  if (Array.isArray(node)) {
    return node.map((child, i) => (
      <Fragment key={i}>{toMagneticNodes(child, isEm)}</Fragment>
    ));
  }

  return node;
}

export function MagneticText({ children, size }: { children: React.ReactNode; size?: "title" | "body" }) {
  return <>{toMagneticNodes(children)}</>;
}

export const ZoomText = MagneticText;

export function CursorProximityController() {
  const [location] = useLocation();

  useEffect(() => {
    // Completely disable proximity wave on /intelligence as requested
    if (location === "/intelligence" || location.startsWith("/intelligence")) {
      const active = document.querySelectorAll<HTMLElement>(".zoom-char.char-active");
      active.forEach((el) => {
        el.style.transform = "";
        el.classList.remove("char-active");
      });
      return;
    }

    let animId: number;
    let mouseX = -9999;
    let mouseY = -9999;
    let isMoving = false;
    const activeChars = new Set<HTMLElement>();

    // 46px radius: affects only characters in cursor's immediate proximity
    const RADIUS = 46;
    const MAX_LIFT = 3.5; // 3.5px subtle upward floating movement
    const MAX_SCALE = 0.085; // Subtle 8.5% scale
    const MAX_SCALE_EM = 0.11;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMoving = true;
    };

    const onPointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
      activeChars.forEach((el) => {
        el.style.transform = "";
        el.classList.remove("char-active");
        el.classList.remove("tick-active");
      });
      activeChars.clear();
      isMoving = false;
    };

    const update = () => {
      if (isMoving) {
        isMoving = false;
        const elements = document.querySelectorAll<HTMLElement>(".zoom-char, .zoom-tick");
        const nextActive = new Set<HTMLElement>();

        elements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (
            rect.bottom < 0 ||
            rect.top > window.innerHeight ||
            rect.right < 0 ||
            rect.left > window.innerWidth ||
            rect.width === 0
          ) {
            return;
          }

          const isTick = el.classList.contains("zoom-tick");
          const targetRadius = isTick ? 64 : RADIUS;

          // Distance to nearest vertical edge of element (handles small and giant items alike)
          const clampedY = Math.max(rect.top, Math.min(mouseY, rect.bottom));
          const dy = mouseY - clampedY;
          if (Math.abs(dy) > targetRadius) {
            if (activeChars.has(el)) {
              el.style.transform = "";
              el.classList.remove("char-active");
              el.classList.remove("tick-active");
            }
            return;
          }

          // Distance to nearest horizontal edge of element
          const clampedX = Math.max(rect.left, Math.min(mouseX, rect.right));
          const dx = mouseX - clampedX;
          const dist = Math.hypot(dx, dy);

          if (dist < targetRadius) {
            const proximity = 1 - dist / targetRadius;
            const ease = Math.sin((proximity * Math.PI) / 2);

            if (isTick) {
              const scaleX = 1 + 0.65 * ease;
              const scaleY = 1 + 0.85 * ease;
              el.style.transform = `scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(2)})`;
              el.classList.add("tick-active");
            } else {
              const isEm = el.classList.contains("zoom-char--em");
              const peakScale = isEm ? MAX_SCALE_EM : MAX_SCALE;
              const scale = 1 + peakScale * ease;
              const lift = -MAX_LIFT * ease;

              el.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
              el.classList.add("char-active");
            }
            nextActive.add(el);
          } else if (activeChars.has(el)) {
            el.style.transform = "";
            el.classList.remove("char-active");
            el.classList.remove("tick-active");
          }
        });

        activeChars.forEach((el) => {
          if (!nextActive.has(el)) {
            el.style.transform = "";
            el.classList.remove("char-active");
            el.classList.remove("tick-active");
          }
        });

        activeChars.clear();
        nextActive.forEach((el) => activeChars.add(el));
      }
      animId = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    animId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      cancelAnimationFrame(animId);
      activeChars.forEach((el) => {
        el.style.transform = "";
        el.classList.remove("char-active");
        el.classList.remove("tick-active");
      });
    };
  }, [location]);

  return null;
}
