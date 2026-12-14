// Lets style={{ "--cols": "..." }} use CSS variables.
import "react";
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
