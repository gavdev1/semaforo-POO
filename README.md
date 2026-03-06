# 🚦 Semáforo Interactivo en JavaScript

Una simulación lógica de un semáforo funcional utilizando **JavaScript Moderno (ES6+)**, orientado a objetos. Este proyecto permite controlar el ciclo de luces (rojo, amarillo, verde) mediante una interfaz de usuario sencilla.

## 🚀 Características

* **Lógica POO**: Todo el comportamiento está encapsulado en la clase `Semaforo`.
* **Control de Intervalos**: Ciclo automático de cambio de luces cada 5 segundos.
* **Gestión de Estados**: Sistema inteligente para alternar entre colores sin solapamientos.
* **Interfaz Dinámica**: Los botones se habilitan/deshabilitan según el estado actual para evitar errores de ejecución.

---


## 🧠 Explicación de la Lógica

### El Ciclo de Estados

El script utiliza una fórmula matemática para recorrer el array de colores de forma infinita:
`this.estadoActual = (this.estadoActual + 1) % this.estados.length;`

| Estado Actual | Cálculo (Índice + 1) % 3 | Siguiente Luz |
| --- | --- | --- |
| 0 (Rojo) | (0 + 1) % 3 = **1** | Amarilla |
| 1 (Amarillo) | (1 + 1) % 3 = **2** | Verde |
| 2 (Verde) | (2 + 1) % 3 = **0** | Roja |

---

## ⚙️ Métodos Principales

* **`iniciar()`**: Activa el `setInterval` y bloquea el botón de inicio para prevenir múltiples hilos de ejecución.
* **`detener()`**: Limpia el intervalo mediante `clearInterval` y restablece los controles.
* **`cambiarLuz()`**: Orquestador que apaga los focos activos, calcula la siguiente posición y enciende el nuevo color.
* **`apagarTodas()`**: Método de limpieza que asegura que no haya dos luces encendidas al mismo tiempo.

---

## 📝 Instalación y Uso

1. Copia el código de la clase `Semaforo` en un archivo llamado `script.js`.
2. Crea un archivo `index.html` con la estructura mencionada arriba.
3. Vincula el script antes del cierre de la etiqueta `</body>`.
4. ¡Abre el archivo en tu navegador y presiona **Iniciar**!
