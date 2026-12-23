# E36 Scanner

Escáner web para BMW E36 318i (M44 / DME Bosch M5.2) usando un cable KKL 409.1 (FTDI) por USB.

Funciona en Google Chrome para Android (WebUSB). Abrir: https://ariaseglitch.github.io/e36-scanner/

- Datos en vivo (tabla tomada de ME5.2_M44.json del Gauge.S)
- Lectura y borrado de códigos (experimental)
- Grabación de recorridos a CSV
- Simulador para probar sin el carro

Mientras se escanea, el Gauge.S debe estar en "Restart to WiFi" o desconectado: ambos comparten la K-Line.

## Fuentes de los códigos

- Tabla de fallas y condiciones: descripción `DM524DS0` (motor), `ASC4GUS` (ABS/ASC), `EWS3` (inmovilizador), documentada en [emdzej/ediabasx-docs-sgbd](https://github.com/emdzej/ediabasx-docs-sgbd); traducción propia.
- Memoria secundaria (servicio 0x14): [mushitaro/E46M3-Monitoring](https://github.com/mushitaro/E46M3-Monitoring) (MIT).
