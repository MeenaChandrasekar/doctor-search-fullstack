import { cn } from "../../lib/utils"; 

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  const base = "px-4 py-2 rounded-md font-medium transition-colors";
  const styles = variant === "outline"
    ? "border border-gray-300 text-gray-700 hover:bg-gray-100"
    : "bg-blue-600 text-white hover:bg-blue-700";

  return <button className={cn(base, styles, className)} {...props} />;
}
