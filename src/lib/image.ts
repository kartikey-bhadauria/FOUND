const PALETTE: [string, number, number, number][] = [
  ["Black", 20, 20, 20], ["White", 240, 240, 240], ["Gray", 128, 128, 128], ["Silver", 192, 192, 192],
  ["Red", 200, 40, 40], ["Orange", 240, 140, 30], ["Yellow", 245, 220, 60], ["Green", 60, 160, 80],
  ["Teal", 40, 150, 150], ["Blue", 40, 90, 200], ["Navy", 25, 35, 90], ["Purple", 130, 60, 170],
  ["Pink", 240, 140, 180], ["Brown", 120, 75, 40], ["Beige", 220, 200, 160],
];

export async function compressImage(file: File): Promise<File> {
  const { default: imageCompression } = await import("browser-image-compression");
  return imageCompression(file, { maxSizeMB: 0.2, maxWidthOrHeight: 1200, fileType: "image/webp", useWebWorker: true });
}

export function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

/** Averages a downscaled copy of the image and snaps it to a readable color name. */
export function dominantColor(src: string): Promise<{ name: string; hex: string }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 32; c.height = 32;
      const ctx = c.getContext("2d");
      if (!ctx) return resolve({ name: "Gray", hex: "#808080" });
      ctx.drawImage(img, 0, 0, 32, 32);
      const d = ctx.getImageData(0, 0, 32, 32).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i] ?? 0; g += d[i + 1] ?? 0; b += d[i + 2] ?? 0; n++; }
      r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
      let best = "Gray", dist = Infinity;
      for (const [name, pr, pg, pb] of PALETTE) {
        const dd = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
        if (dd < dist) { dist = dd; best = name; }
      }
      const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
      resolve({ name: best, hex });
    };
    img.onerror = () => resolve({ name: "Gray", hex: "#808080" });
    img.src = src;
  });
}

const NAMED: Record<string, string> = Object.fromEntries(
  PALETTE.map(([n, r, g, b]) => [n, `rgb(${r} ${g} ${b})`]),
);
export function colorSwatch(name: string): string {
  return NAMED[name] ?? "rgb(160 160 160)";
}
