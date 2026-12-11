import { useEffect, useRef } from "react";

const AuroraCanvas = ({ density = 42, className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    const particles = Array.from({ length: density }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.0014,
      vy: (Math.random() - 0.5) * 0.0014,
      r: Math.random() * 2.2 + 1,
    }));

    const render = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Soft ambient aurora glows
      const g1 = ctx.createRadialGradient(
        width * (0.25 + mouse.x * 0.04),
        height * (0.25 + mouse.y * 0.04),
        10,
        width * 0.25,
        height * 0.25,
        width * 0.48
      );
      g1.addColorStop(0, "rgba(126, 236, 109, 0.14)");
      g1.addColorStop(1, "rgba(126, 236, 109, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * (0.8 - mouse.x * 0.05),
        height * (0.7 - mouse.y * 0.05),
        10,
        width * 0.8,
        height * 0.7,
        width * 0.42
      );
      g2.addColorStop(0, "rgba(16, 185, 129, 0.12)");
      g2.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 3D depth-projected particle mesh
      const projected = particles.map((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > 1 || p.x < -1) p.vx *= -1;
        if (p.y > 1 || p.y < -1) p.vy *= -1;

        const scale = 1 / p.z;
        const px = width * 0.5 + (p.x + mouse.x * 0.06 * p.z) * width * 0.48 * scale;
        const py = height * 0.5 + (p.y + mouse.y * 0.06 * p.z) * height * 0.48 * scale;
        return { px, py, r: p.r * scale, z: p.z };
      });

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        ctx.beginPath();
        ctx.arc(a.px, a.py, Math.min(a.r, 4.2), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(126, 236, 109, ${Math.max(0.18, 0.65 - a.z * 0.28)})`;
        ctx.fill();

        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = `rgba(126, 236, 109, ${(1 - dist / 130) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

export default AuroraCanvas;
