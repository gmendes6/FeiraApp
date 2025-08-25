import React from "react";

type BannerImageProps = {
  /** URL do SVG/PNG de fundo */
  src?: string;
  /** posição absoluta */
  top?: number;
  left?: number;
  /** dimensões */
  width?: number;
  height?: number;
  /** classes extras */
  className?: string;
};

export default function BannerImage({
  src = "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_27026.svg",
  top = 63.4967,
  left = 73.1808,
  width = 429.773,
  height = 122.789,
  className = "",
}: BannerImageProps) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        top,
        left,
        width,
        height,
        // z-index do original
        zIndex: 1039,
      }}
      aria-hidden
    >
      <div
        className="w-full h-full bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${src})`,
          // Mantém o “cover” do original e evita distorção
          backgroundPosition: "center",
        }}
      />
    </div>
  );
}
