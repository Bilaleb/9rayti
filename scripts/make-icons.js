const sharp = require("sharp");

const SRC = "public/icon-1024.png";
const sizes = [
  [1024, "public/icon-1024.png"],
  [512, "public/icon-512.png"],
  [512, "public/icon.png"],
  [192, "public/icon-192.png"],
  [180, "public/apple-touch-icon.png"],
  [32, "public/favicon-32.png"],
];

(async () => {
  for (const [size, out] of sizes) {
    await sharp(SRC).resize(size, size).png().toFile(out);
    console.log(out, size);
  }
  const inner = await sharp(SRC).resize(410, 410).png().toBuffer();
  await sharp({
    create: { width: 512, height: 512, channels: 4, background: "#F97316" },
  })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile("public/icon-maskable-512.png");
  console.log("public/icon-maskable-512.png");
})();
