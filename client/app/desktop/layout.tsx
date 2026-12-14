import { Platypi } from "next/font/google";

const platypi = Platypi({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-platypi",
});


export default function DesktopLayout({children}:{children: React.ReactNode}) {
    return(
        <div lang="es" className={platypi.variable}>
            {children}  
        </div>
    );
}