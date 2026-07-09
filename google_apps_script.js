/**
 * GOOGLE APPS SCRIPT - GUARDAR FORMULARIOS EN GOOGLE SHEETS
 * 
 * INSTRUCCIONES:
 * 1. Entra a tu Google Sheet.
 * 2. En el menú superior, ve a: Extensiones -> Apps Script.
 * 3. Borra el código por defecto y pega este código completo.
 * 4. Cambia el 'SHEET_ID' de abajo por el ID de tu hoja (el código largo en la URL).
 * 5. Haz clic en "Guardar" (ícono de disquete).
 * 6. Haz clic en "Implementar" (botón azul arriba a la derecha) -> "Nueva implementación".
 * 7. En tipo de implementación, selecciona "Aplicación web".
 * 8. Configura:
 *    - Descripción: Guardar Pedidos Pojhon
 *    - Ejecutar como: Tú (tu correo)
 *    - Quién tiene acceso: "Cualquiera" (Any) <- IMPORTANTE para que la web pueda enviarlo.
 * 9. Haz clic en "Implementar". Te pedirá autorizar accesos (otorga todos los permisos).
 * 10. Copia la "URL de la aplicación web" (termina en `/exec`) y pégala en `WEB_APP_URL` dentro de `src/services/googleSheets.ts`.
 */

// Reemplaza esto con el ID de tu Google Sheet
var SHEET_ID = "1xHULbiKBssctUEJ_q93XQNP--_sKEJofOLk965lbGoU";

function doPost(e) {
  try {
    // Leer los datos del POST
    var requestData = JSON.parse(e.postData.contents);
    var sheetName = requestData.sheetName;
    var data = requestData.data;
    
    // Abrir la hoja de cálculo
    var doc = SpreadsheetApp.openById(SHEET_ID);
    var sheet = doc.getSheetByName(sheetName);
    
    // Si la hoja no existe, la creamos
    if (!sheet) {
      sheet = doc.insertSheet(sheetName);
    }
    
    // Obtener las cabeceras de la primera fila
    var lastColumn = sheet.getLastColumn();
    var headers = [];
    if (lastColumn > 0) {
      headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    }
    
    // Si la hoja está vacía, creamos las cabeceras basándonos en los datos enviados
    if (headers.length === 0) {
      headers = Object.keys(data);
      sheet.appendRow(headers);
    }
    
    // Alinear los datos recibidos con las columnas/cabeceras existentes
    var newRow = headers.map(function(header) {
      return data[header] !== undefined ? data[header] : "";
    });
    
    // Agregar la nueva fila a la hoja
    sheet.appendRow(newRow);
    
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Datos guardados correctamente." 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Función de prueba por si accedes por navegador a la URL
function doGet(e) {
  return ContentService.createTextOutput("El script de Google Apps Script está activo y listo para recibir peticiones POST.");
}
