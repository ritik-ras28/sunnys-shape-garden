(function (global) {
  "use strict";

  const SHAPES = [
    {
      id: "circle",
      label: "Circle",
      hindiLabel: "गोला",
      fill: "#FF6B6B",
      stroke: "#D94848",
      render: (fill, stroke) =>
        `<circle cx="50" cy="50" r="38" fill="${fill}" stroke="${stroke}" stroke-width="5" />` +
        `<ellipse cx="38" cy="36" rx="10" ry="6" transform="rotate(-25 38 36)" fill="rgba(255,255,255,0.32)" />`
    },
    {
      id: "square",
      label: "Square",
      hindiLabel: "चौकोर",
      fill: "#FF9F43",
      stroke: "#D9781C",
      render: (fill, stroke) =>
        `<rect x="14" y="14" width="72" height="72" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="5" />` +
        `<rect x="23" y="23" width="22" height="8" rx="4" fill="rgba(255,255,255,0.32)" />`
    },
    {
      id: "triangle",
      label: "Triangle",
      hindiLabel: "तिकोन",
      fill: "#4EA8DE",
      stroke: "#2C7FB8",
      render: (fill, stroke) =>
        `<path d="M50 13 L87 81 Q89 85 84 85 L16 85 Q11 85 13 81 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round" />` +
        `<path d="M43 32 L34 50" stroke="rgba(255,255,255,0.35)" stroke-width="6" stroke-linecap="round" />`
    },
    {
      id: "star",
      label: "Star",
      hindiLabel: "तारा",
      fill: "#FFD166",
      stroke: "#D49B1A",
      render: (fill, stroke) =>
        `<path d="M50 10 L61 34 L88 38 L68 56 L73 83 L50 70 L27 83 L32 56 L12 38 L39 34 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round" />` +
        `<circle cx="43" cy="40" r="5" fill="rgba(255,255,255,0.4)" />`
    },
    {
      id: "heart",
      label: "Heart",
      hindiLabel: "दिल",
      fill: "#F06595",
      stroke: "#C93B6E",
      render: (fill, stroke) =>
        `<path d="M50 84 C50 84 13 61 13 35 C13 21 24 13 35 13 C43 13 48 18 50 23 C52 18 57 13 65 13 C76 13 87 21 87 35 C87 61 50 84 50 84 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round" />` +
        `<ellipse cx="32" cy="31" rx="7" ry="4.5" transform="rotate(-30 32 31)" fill="rgba(255,255,255,0.32)" />`
    },
    {
      id: "diamond",
      label: "Diamond",
      hindiLabel: "हीरा",
      fill: "#9B72CF",
      stroke: "#734BA8",
      render: (fill, stroke) =>
        `<path d="M50 10 L86 50 L50 90 L14 50 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round" />` +
        `<path d="M44 26 L31 41" stroke="rgba(255,255,255,0.32)" stroke-width="6" stroke-linecap="round" />`
    },
    {
      id: "apple",
      label: "Apple",
      fill: "#FF595E",
      stroke: "#C92A2A",
      render: (fill, stroke) =>
        `<path d="M50 28 C34 20 18 32 18 52 C18 73 34 88 46 86 C49 85.5 51 85.5 54 86 C66 88 82 73 82 52 C82 32 66 20 50 28 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round" />` +
        `<path d="M50 28 Q52 15 60 12" fill="none" stroke="#6F4E37" stroke-width="4.5" stroke-linecap="round" />` +
        `<path d="M52 21 Q65 12 68 23 Q58 28 52 21 Z" fill="#6BCB77" stroke="#3B873E" stroke-width="3" stroke-linejoin="round" />` +
        `<ellipse cx="34" cy="44" rx="6" ry="10" transform="rotate(-15 34 44)" fill="rgba(255,255,255,0.3)" />`
    },
    {
      id: "ball",
      label: "Ball",
      fill: "#4CC9F0",
      stroke: "#2176AE",
      render: (fill, stroke) =>
        `<circle cx="50" cy="50" r="37" fill="${fill}" stroke="${stroke}" stroke-width="4.5" />` +
        `<path d="M50 13 A37 37 0 0 1 50 87" fill="#FFD166" stroke="${stroke}" stroke-width="3.5" />` +
        `<path d="M20 28 Q50 42 80 28" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round" />` +
        `<circle cx="50" cy="50" r="37" fill="none" stroke="${stroke}" stroke-width="4.5" />`
    },
    {
      id: "house",
      label: "House",
      fill: "#FFE5B4",
      stroke: "#C97B36",
      render: (fill, stroke) =>
        `<rect x="22" y="45" width="56" height="41" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="4.5" />` +
        `<path d="M13 48 L50 16 L87 48 Z" fill="#FF6B6B" stroke="#C92A2A" stroke-width="4.5" stroke-linejoin="round" />` +
        `<rect x="42" y="59" width="16" height="27" rx="3" fill="#8D5524" stroke="#5C3614" stroke-width="3" />` +
        `<rect x="27" y="55" width="11" height="11" rx="2" fill="#8ECAE6" stroke="#2176AE" stroke-width="2.5" />`
    },
    {
      id: "car",
      label: "Car",
      fill: "#4EA8DE",
      stroke: "#1D5E8C",
      render: (fill, stroke) =>
        `<path d="M22 48 L31 29 Q34 25 40 25 H60 Q66 25 69 29 L78 48 Z" fill="#8ECAE6" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round" />` +
        `<rect x="11" y="46" width="78" height="24" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="4.5" />` +
        `<circle cx="29" cy="72" r="10" fill="#3D3124" stroke="#221A12" stroke-width="3" />` +
        `<circle cx="29" cy="72" r="4" fill="#E9ECEF" />` +
        `<circle cx="71" cy="72" r="10" fill="#3D3124" stroke="#221A12" stroke-width="3" />` +
        `<circle cx="71" cy="72" r="4" fill="#E9ECEF" />`
    },
    {
      id: "tree",
      label: "Tree",
      fill: "#6BCB77",
      stroke: "#3B873E",
      render: (fill, stroke) =>
        `<rect x="42" y="58" width="16" height="29" rx="4" fill="#8D5524" stroke="#5C3614" stroke-width="4" />` +
        `<circle cx="50" cy="36" r="24" fill="${fill}" stroke="${stroke}" stroke-width="4.5" />` +
        `<circle cx="33" cy="46" r="16" fill="${fill}" stroke="${stroke}" stroke-width="4" />` +
        `<circle cx="67" cy="46" r="16" fill="${fill}" stroke="${stroke}" stroke-width="4" />` +
        `<circle cx="50" cy="38" r="20" fill="${fill}" />`
    },
    {
      id: "balloon",
      label: "Balloon",
      fill: "#F06595",
      stroke: "#B53060",
      render: (fill, stroke) =>
        `<path d="M50 72 Q46 82 52 91" fill="none" stroke="#6A5A48" stroke-width="3.5" stroke-linecap="round" />` +
        `<path d="M45 68 L55 68 L50 74 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round" />` +
        `<ellipse cx="50" cy="40" rx="25" ry="30" fill="${fill}" stroke="${stroke}" stroke-width="4.5" />` +
        `<ellipse cx="40" cy="29" rx="6" ry="10" transform="rotate(-20 40 29)" fill="rgba(255,255,255,0.35)" />`
    }
  ];

  function createShapeSvg(shape) {
    return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${shape.render(
      shape.fill,
      shape.stroke
    )}</svg>`;
  }

  function createSunnySvg(mood) {
    const isHappy = mood === "happy";
    const mouthPath = isHappy
      ? "M44 65 Q60 80 76 65"
      : "M46 66 Q60 76 74 66";

    return `
      <svg class="sunny-svg" viewBox="0 0 120 120" aria-hidden="true">
        <!-- Sun rays -->
        <g stroke="#FFB703" stroke-width="7" stroke-linecap="round">
          <line x1="60" y1="8" x2="60" y2="18" />
          <line x1="60" y1="102" x2="60" y2="112" />
          <line x1="8" y1="60" x2="18" y2="60" />
          <line x1="102" y1="60" x2="112" y2="60" />
          <line x1="23" y1="23" x2="30" y2="30" />
          <line x1="90" y1="90" x2="97" y2="97" />
          <line x1="97" y1="23" x2="90" y2="30" />
          <line x1="30" y1="90" x2="23" y2="97" />
        </g>
        <!-- Sunny face -->
        <circle cx="60" cy="60" r="36" fill="#FFD166" stroke="#F4A261" stroke-width="4" />
        <!-- Rosy cheeks -->
        <ellipse cx="39" cy="63" rx="6" ry="4" fill="#FF8FA3" opacity="0.7" />
        <ellipse cx="81" cy="63" rx="6" ry="4" fill="#FF8FA3" opacity="0.7" />
        <!-- Eyes -->
        <circle cx="47" cy="52" r="4.5" fill="#3D3124" />
        <circle cx="73" cy="52" r="4.5" fill="#3D3124" />
        <circle cx="48.5" cy="50.5" r="1.5" fill="#FFFFFF" />
        <circle cx="74.5" cy="50.5" r="1.5" fill="#FFFFFF" />
        <!-- Smile -->
        <path d="${mouthPath}" fill="none" stroke="#3D3124" stroke-width="4.5" stroke-linecap="round" />
      </svg>
    `;
  }

  function createFlowerSvg(isBloomed, petalColor) {
    if (!isBloomed) {
      return `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <line x1="20" y1="20" x2="20" y2="35" stroke="#6AA84F" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="20" cy="17" r="6" fill="#D8E2DC" stroke="#A3B18A" stroke-width="2.5" />
        </svg>
      `;
    }

    const color = petalColor || "#FF8FA3";
    return `
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <line x1="20" y1="20" x2="20" y2="36" stroke="#588157" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="20" cy="10" r="5.5" fill="${color}" />
        <circle cx="27" cy="15" r="5.5" fill="${color}" />
        <circle cx="24" cy="23" r="5.5" fill="${color}" />
        <circle cx="16" cy="23" r="5.5" fill="${color}" />
        <circle cx="13" cy="15" r="5.5" fill="${color}" />
        <circle cx="20" cy="17" r="5" fill="#FFD166" />
      </svg>
    `;
  }

  global.SunnyGarden = global.SunnyGarden || {};
  global.SunnyGarden.Shapes = {
    LIST: SHAPES,
    createShapeSvg,
    createSunnySvg,
    createFlowerSvg
  };
})(window);
