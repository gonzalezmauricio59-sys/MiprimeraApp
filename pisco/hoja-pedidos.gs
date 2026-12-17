/**
 * Hoja de pedidos Mal Portado — Google Apps Script
 *
 * Cómo instalarla (una sola vez):
 * 1. Abre la hoja "Pedidos Mal Portado" en Google Drive (o crea una nueva).
 * 2. Menú Extensiones > Apps Script. Borra lo que aparece y pega TODO este archivo. Guarda.
 * 3. Botón "Implementar" > "Nueva implementación" > tipo "Aplicación web".
 *      Ejecutar como: Yo    ·    Quién tiene acceso: Cualquier persona
 * 4. Autoriza los permisos y copia la URL que termina en /exec.
 * 5. Pega esa URL en pisco/index.html, en CONFIG.hojaPedidos.
 *
 * Cada pedido o cotización enviado desde el catálogo agrega una fila con su N° de orden.
 * Además te llega un correo con cada pedido nuevo (copia de aviso).
 * Cliente, Entrega y Pago llegan desde el carrito. Estado y Notas los actualizan ustedes.
 */
const HOJA = 'Pedidos';
const AVISAR = true;   // envía un correo por cada pedido nuevo
const COLUMNAS = ['Fecha', 'N° orden', 'Tipo', 'Detalle', 'Total', 'Estado', 'Cliente', 'Entrega', 'Pago', 'Notas'];

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Usa la pestaña "Pedidos" o, si no existe, la primera pestaña de la hoja.
  const sh = ss.getSheetByName(HOJA) || ss.getSheets()[0];
  if (sh.getRange(1, 1).getValue() !== 'Fecha' || !sh.getRange('F2').getDataValidation()) {
    if (sh.getRange(1, 1).getValue() !== 'Fecha') sh.insertRowBefore(1);
    sh.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]);
    sh.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold').setBackground('#1f3d2e').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange('F2:F').setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(['Nuevo', 'Confirmado', 'Pagado', 'Entregado', 'Cancelado'], true).build());
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const limpio = v => String(v == null ? '' : v).slice(0, 500).replace(/^[=+\-@]/, "'$&");
    hoja_().appendRow([new Date(), limpio(d.orden), limpio(d.tipo), limpio(d.detalle),
      d.total === '' || d.total == null ? '' : Number(d.total) || '', 'Nuevo',
      limpio(d.cliente), limpio(d.entrega), limpio(d.pago), limpio(d.notas)]);
    // Copia del pedido a tu correo (el dueño de la hoja). Pon AVISAR = false para desactivarlo.
    if (AVISAR) {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), `🍸 Nuevo ${d.tipo || 'pedido'} ${d.orden || ''}`,
        `N° orden: ${d.orden}\nTipo: ${d.tipo}\nCliente: ${d.cliente || '-'}\nEntrega: ${d.entrega || '-'}\nPago: ${d.pago || '-'}\nDetalle: ${d.detalle}\nTotal: ${d.total || '-'}\n\nVer hoja: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`);
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Hoja de pedidos Mal Portado: activa');
}
