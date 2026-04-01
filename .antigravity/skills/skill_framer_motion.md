# Skill: Framer Motion — Física de Animaciones

## Instrucción de Habilidad

Siempre que el `motion_agent` anime componentes, **debe usar la librería Framer Motion** con físicas de tipo `spring` para que el movimiento se sienta orgánico y no mecánico.

## Configuración Base de Spring

```ts
const springConfig = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};
```

## Ejemplo de Uso

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: "spring", stiffness: 100, damping: 20 }}
>
  {/* contenido */}
</motion.div>
```

## Reglas Adicionales

- Para **stagger** (aparición secuencial de hijos), usar `staggerChildren: 0.08` en el `variants` del padre.
- Para **scroll-triggered**, usar `whileInView` junto con `viewport={{ once: true, margin: "-100px" }}`.
- Evitar `type: "tween"` salvo para transiciones de color o opacidad pura donde spring no aplica.
- Respetar siempre `prefers-reduced-motion`:

```tsx
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const transition = prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 100, damping: 20 };
```
