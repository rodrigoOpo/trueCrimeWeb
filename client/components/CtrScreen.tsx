import { CSSProperties, ReactNode } from "react";

export interface CrtScreenProps {
  children?: ReactNode;
  width?: string;
  height?: string;
  lightColorFirst?: string;
  lightColorSecond?: string;
  lineColor?: string;
  lineHeight?: string;
  scanColor?: string;
  textColor?: string;
  className?: string;
}

const CRT_CLASSES = [
  // Tamaño y layout
  "relative z-[1] mx-auto my-4 overflow-hidden p-2",
  "w-[var(--crt__width)] h-[var(--crt__height)]",

  // Tipografía
  "font-workbench font-bold text-[color:var(--crt-text__color)]",

  // Fondo: líneas horizontales + luz radial
  "bg-[repeating-linear-gradient(to_bottom,transparent,transparent_var(--crt-linear__height),var(--crt-linear__color)_var(--crt-linear__height),var(--crt-linear__color)_calc(var(--crt-linear__height)*2)),radial-gradient(var(--crt-light__color-first),var(--crt-light__color-second))]",

  // Barrido de escaneo (::after)
  "after:content-[''] after:absolute after:left-0 after:top-[-100%]",
  "after:w-full after:h-full after:z-[2]",
  "after:bg-[linear-gradient(to_bottom,transparent,transparent_80%,var(--crt-scan__color)_100%)]",
  "after:mix-blend-color-burn after:mix-blend-color-burn after:animate-[scan-line_3s_linear_1s_infinite]",

  // Párrafos hijos
  "[&_p]:m-2",
].join(" ");

export function CrtScreen({
  children,
  width = "500px",
  height = "500px",
  lightColorFirst = "white",
  lightColorSecond = "#000A00",
  lineColor = "#00200033",
  lineHeight = "5px",
  scanColor = "#11221166",
  textColor = "white",
  className = "",
}: CrtScreenProps) {
  const vars = {
    "--crt__width": width,
    "--crt__height": height,
    "--crt-light__color-first": lightColorFirst,
    "--crt-light__color-second": lightColorSecond,
    "--crt-linear__color": lineColor,
    "--crt-linear__height": lineHeight,
    "--crt-scan__color": scanColor,
    "--crt-text__color": textColor,
  } as CSSProperties;

  return (
    <div className={`${CRT_CLASSES} ${className}`.trim()} style={vars}>
      {children}
    </div>
  );
}