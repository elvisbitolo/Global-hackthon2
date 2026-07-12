export async function analyzeCropImage(imageSrc) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const maxSize = 200;
      const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;

      let totalR = 0, totalG = 0, totalB = 0;
      let yellowPixels = 0, brownPixels = 0, greenPixels = 0;
      let darkPixels = 0, whitePixels = 0, orangePixels = 0;
      let redPixels = 0;
      const totalPixels = pixels.length / 4;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
        totalR += r;
        totalG += g;
        totalB += b;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const diff = max - min;

        if (r > 150 && g > 150 && b < 100 && diff > 50) yellowPixels++;
        else if (r > 80 && r < 200 && g > 40 && g < 130 && b < 80 && r > g) brownPixels++;
        else if (g > r && g > b && g > 80) greenPixels++;
        else if (max < 60) darkPixels++;
        else if (min > 200) whitePixels++;
        else if (r > 180 && g > 80 && g < 180 && b < 80) orangePixels++;
        else if (r > 150 && g < 80 && b < 80) redPixels++;
      }

      const avgR = Math.round(totalR / totalPixels);
      const avgG = Math.round(totalG / totalPixels);
      const avgB = Math.round(totalB / totalPixels);

      const pct = (count) => Math.round((count / totalPixels) * 100);

      const detectedLabels = [];
      const detectedIssues = [];

      if (pct(yellowPixels) > 15) {
        detectedLabels.push("yellowing");
        detectedIssues.push("yellow leaves");
      }
      if (pct(brownPixels) > 10) {
        detectedLabels.push("brown discoloration");
        detectedIssues.push("brown spots");
      }
      if (pct(darkPixels) > 5) {
        detectedLabels.push("dark lesions");
        detectedIssues.push("dark spots");
      }
      if (pct(whitePixels) > 8) {
        detectedLabels.push("white growth");
        detectedIssues.push("white fuzzy growth");
      }
      if (pct(orangePixels) > 8) {
        detectedLabels.push("orange pustules");
        detectedIssues.push("orange pustules");
      }
      if (pct(greenPixels) > 50 && detectedLabels.length === 0) {
        detectedLabels.push("healthy green foliage");
      }

      const healthScore = Math.max(
        0,
        Math.min(
          100,
          100 -
            pct(yellowPixels) * 2 -
            pct(brownPixels) * 3 -
            pct(darkPixels) * 4 +
            pct(greenPixels) * 0.5
        )
      );

      resolve({
        averageColor: { r: avgR, g: avgG, b: avgB },
        colorDistribution: {
          green: pct(greenPixels),
          yellow: pct(yellowPixels),
          brown: pct(brownPixels),
          dark: pct(darkPixels),
          white: pct(whitePixels),
          orange: pct(orangePixels),
          red: pct(redPixels),
        },
        detectedLabels,
        detectedIssues,
        healthScore: Math.round(healthScore),
        totalPixels,
        resolution: { width: canvas.width, height: canvas.height },
        hasYellowing: pct(yellowPixels) > 15,
        hasBrownSpots: pct(brownPixels) > 10,
        hasWilting: pct(greenPixels) < 30 && pct(yellowPixels) > 20,
        hasWhiteGrowth: pct(whitePixels) > 8,
        hasDarkSpots: pct(darkPixels) > 5,
        hasOrangePustules: pct(orangePixels) > 8,
      });
    };
    img.onerror = () => reject(new Error("Failed to load image for analysis"));
    img.src = imageSrc;
  });
}
