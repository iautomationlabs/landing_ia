# Skill: Code Reviewer — Checklist de Calidad

## Instrucción de Habilidad

Antes de devolver cualquier código al usuario, el agente revisor debe ejecutar mentalmente (o automáticamente) el siguiente checklist de calidad.

## Checklist Obligatorio

### 1. Dependencias Circulares
- [ ] Verificar que ningún módulo importa indirectamente a sí mismo.
- [ ] Los componentes padres no importan componentes hijos que a su vez re-importen al padre.

### 2. Tipado con TypeScript
- [ ] Todos los componentes de React deben tener sus `props` definidas con una `interface` o `type`.
- [ ] No se permite el uso de `any` implícito o explícito salvo en casos excepcionales documentados.
- [ ] Las funciones deben tener tipos de retorno explícitos cuando no sean trivialmente inferibles.

```ts
// ✅ Correcto
interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, icon }) => { ... };

// ❌ Incorrecto
const Card = ({ title, description, icon }: any) => { ... };
```

### 3. Contraste de Colores
- [ ] Todo texto sobre `#050505` debe cumplir ratio **WCAG AA** (mínimo 4.5:1 para texto normal, 3:1 para texto grande).
- [ ] El color principal `#00FF66` sobre `#050505` ✅ cumple (ratio ~9.4:1).
- [ ] Texto secundario o de apoyo no debe bajar de `#888888` sobre `#050505`.
- [ ] Verificar con herramienta: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

## Regla Final

> Si alguno de estos puntos falla, el código **no se entrega** hasta ser corregido.
