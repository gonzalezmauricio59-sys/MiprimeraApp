# MiprimeraApp
Realizare mi primera App

## 🐾 Mis Mascotas (`mascotas/`)

App instalable (PWA) para el cuidado de mascotas. Funciona sin conexión y guarda todo en el dispositivo.

- **Varias mascotas** con foto de perfil, especie, raza, edad, microchip, alergias y veterinario.
- **Salud**: vacunas (con fecha de refuerzo), desparasitaciones, medicamentos, citas veterinarias, peso (con gráfico) y notas.
- **Hoy**: checklist de la rutina diaria y avisos de vacunas o citas vencidas/próximas.
- **Rutina**: horarios de comida, paseo, medicamentos, aseo… por día de la semana, con notificaciones.
- **Fotos** con fecha y descripción, agrupadas por mes.
- Exportar a calendario (`.ics`), compartir la ficha de la mascota, y respaldo/restauración en JSON.

Para usarla, abre `mascotas/index.html` desde un servidor web (por ejemplo GitHub Pages) y agrégala a la pantalla de inicio.

## 🍸 Catálogo Pisco Sour (`pisco/`)

Catálogo con carrito que envía el pedido armado por WhatsApp (nombre, despacho o retiro, fecha, horario, forma de pago y total).
Para personalizarlo, edita el bloque **CONFIGURACIÓN** al inicio de `pisco/index.html`: número de WhatsApp, nombre, productos, formatos y precios.

## 🧺 Caja Fiel — margen y clientes (`negocio/`)

App instalable (PWA) para almacenes, kioskos, bazares, panaderías y carnicerías. Funciona sin conexión y guarda todo en el dispositivo.

- **Configuración inicial por rubro**: carga categorías, productos y márgenes típicos (se pueden editar). Opción de datos de prueba.
- **Vender**: caja rápida con favoritos y búsqueda, venta por unidad o por kilo (por peso o "dame $3.000"), monto libre, vuelto, medios de pago y **fiado**.
- **Margen**: cada producto muestra margen, recargo y ganancia por unidad, con semáforo frente al margen objetivo de su categoría y precio sugerido. Botón **"Subieron los precios"** para actualizar costos en bloque manteniendo el margen.
- **Clientes y fidelización**: puntos por compra y canje como descuento, segmentos (Nuevo, Frecuente, VIP, En riesgo), historial, frecuencia de visita, productos favoritos y mensajes por WhatsApp (saldo, "te echamos de menos", recordatorio de deuda, comprobante).
- **Resumen**: ventas, ganancia bruta, margen, ticket promedio y comparación con el período anterior; gráfico de 14 días, productos que más ganancia dejan, punto de equilibrio según gastos fijos, alertas de margen, stock, clientes en riesgo y fiado.
- Respaldo/restauración en JSON y exportación de ventas a CSV (Excel).

Para usarla, abre `negocio/index.html` desde un servidor web (por ejemplo GitHub Pages) y agrégala a la pantalla de inicio.
