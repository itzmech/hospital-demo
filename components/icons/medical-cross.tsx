import { cn } from "@/lib/utils"

interface MedicalCrossProps {
  className?: string
}

export function MedicalCross({ className }: MedicalCrossProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-6", className)}
    >
      {/* Medical cross with slight 3D effect */}
      <path
        d="M9 2H15V9H22V15H15V22H9V15H2V9H9V2Z"
        fill="currentColor"
      />
      {/* Inner highlight for depth */}
      <path
        d="M10 3H14V10H21V14H14V21H10V14H3V10H10V3Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
    </svg>
  )
}
