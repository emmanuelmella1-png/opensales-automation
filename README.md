# OpenSales Automation

**Estado:** MVP inicial en desarrollo.  
**Idioma de la interfaz:** español.  
**Licencia:** MIT.

OpenSales Automation es una herramienta web gratuita y de código abierto para preparar cotizaciones comerciales sencillas desde el navegador.

## Funcionalidades actuales

- Datos básicos del vendedor y del cliente.
- Filas ilimitadas de productos y servicios.
- Cálculo de cantidades, precios, descuentos por línea y descuento global.
- Cálculo configurable de impuestos (por defecto 19%; verifica la tasa aplicable antes de emitir documentos).
- Vista de impresión para guardar la cotización como PDF.
- Exportación de líneas a CSV.
- Guardado local en el navegador mediante `localStorage`.

## Ejecutar

No requiere instalación, dependencias ni servidor:

1. Descarga o clona este repositorio.
2. Abre `index.html` en un navegador moderno.
3. Completa los datos y agrega los ítems.
4. Usa **Imprimir / Guardar PDF** para generar el documento.

## Privacidad

La aplicación no transmite datos a un servidor. La cotización guardada permanece en el almacenamiento local del navegador. No guardes información confidencial en dispositivos compartidos.

## Limitaciones conocidas

- No genera folios tributarios ni documentos fiscales electrónicos.
- No sincroniza datos entre dispositivos.
- No incluye autenticación, base de datos ni envío de correos.
- Los cálculos son una ayuda comercial y deben revisarse antes de enviar una oferta.

## Contribuir

Las contribuciones son bienvenidas. Revisa [CONTRIBUTING.md](CONTRIBUTING.md), abre un issue para proponer cambios y describe cómo probaste tu aporte.

## Plan de desarrollo

Consulta [ROADMAP.md](ROADMAP.md) para las próximas mejoras.
