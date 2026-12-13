# Gestión Pública Perú

Portal especializado para profesionales y servidores públicos del Perú. Publica artículos, normativa y herramientas descargables.

## Tecnología
- Next.js 15, React 19 y TypeScript.
- Framer Motion y Lucide React.
- Supabase para autenticación, base de datos y almacenamiento.
- Despliegue previsto en Vercel.

## Desarrollo local
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Configuración del CMS
1. Crear un proyecto en Supabase.
2. Ejecutar `supabase/schema.sql` en el SQL Editor.
3. Configurar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Crear un usuario desde Authentication y asignarle perfil `admin` en `public.profiles` (ver comentario final del SQL).
5. Ingresar a `/admin`.

## Despliegue
Importar el repositorio en Vercel y configurar las variables de entorno de Supabase. El contenido de demostración debe reemplazarse por publicaciones y documentos verificados antes de la difusión pública.

## Consideraciones
Proyecto independiente. La información normativa debe verificarse en las fuentes oficiales correspondientes. No constituye asesoría legal ni pronunciamiento institucional.