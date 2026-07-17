# TrendGear Dashboard - De la Data Sintética a la Web Funcional

Este proyecto es una prueba de concepto integral que demuestra el ciclo de vida completo de los datos: desde su concepción mediante Inteligencia Artificial hasta su visualización en una interfaz dinámica[cite: 1]. Desarrollado para "TrendGear", una tienda tecnológica ficticia, el objetivo es prototipar soluciones de análisis de alto impacto sin exponer información sensible de clientes reales[cite: 1].

## 🛠️ Arquitectura y Tecnologías
*   **Frontend:** HTML5, CSS3 (Arquitectura segregada, Responsive Design)[cite: 1].
*   **Lógica de Negocio:** Vanilla JavaScript (ES6+), Fetch API asíncrono[cite: 1].
*   **Backend / Base de Datos:** Firebase Realtime Database (REST API)[cite: 1].
*   **Generación de Datos:** IA Generativa (One-Shot Prompting)[cite: 1].

---

## 📊 Fase I: Ingeniería y Modelado de Datos

Para garantizar la privacidad y reducir costos operativos[cite: 1], el dataset original fue generado utilizando IA. Se aplicó una técnica de **One-Shot Prompting** para estructurar un modelo a pequeña escala (prototipo de información) en formato PSV, que posteriormente fue convertido a JSON para su ingesta en Firebase[cite: 1].

### One-Shot Prompt Utilizado
A continuación, se detalla el *prompt* exacto utilizado para generar el dataset inicial validado:

> **Actúa como un Ingeniero de Datos.** Necesito generar un dataset sintético en formato PSV (Pipe-Separated Values) con 20 registros para "TrendGear", una tienda de tecnología ficticia.
>
> Debes incluir estrictamente estas 11 columnas, respetando las siguientes reglas de validación:
> 
> *   **Customer ID:** Identificador alfanumérico, único y sin duplicados.
> *   **Name:** Nombre y apellido del cliente.
> *   **Email:** Correo electrónico. Obligatorio usar dominios de prueba seguros como mailinator.com o example.com.
> *   **Product Purchased:** Artículo tecnológico adquirido (ej. Laptop, Smartphone, Monitor).
> *   **Purchase Date:** Fecha de compra en formato ISO YYYY-MM-DD. No deben ser fechas futuras.
> *   **Amount Spent:** Valor numérico de la compra. Debe ser mayor o igual a 0. (Nota: Sin caracteres especiales en la clave para compatibilidad con Firebase).
> *   **Age:** Edad del cliente. Solo valores entre 13 y 100.
> *   **City:** Ciudad coherente del cliente.
> *   **Payment Method:** Método de pago normalizado (ej. "Credit Card", "PayPal", "Debit Card"). No uses variaciones en minúsculas.
> *   **Last Login Date:** Fecha de última actividad en formato ISO YYYY-MM-DD. **Regla crítica:** Esta fecha debe ser igual o posterior a la *Purchase Date*.
> *   **Membership Status:** Nivel de lealtad (ej. Basic, Silver, Gold).
>
> **Ejemplo (One-Shot):**
> Customer ID|Name|Email|Product Purchased|Purchase Date|Amount Spent|Age|City|Payment Method|Last Login Date|Membership Status
> CUST001|Ana Silva|ana.silva@mailinator.com|Wireless Headphones|2023-10-15|120.50|28|Madrid|Credit Card|2023-11-02|Gold
>
> Por favor, genera únicamente los datos crudos en formato PSV listos para copiar, sin texto adicional introductorio.

---

## 💻 Fase II y III: Maquetación e Integración

La interfaz fue construida siguiendo un Checklist de Coherencia Cruzada[cite: 1]:
1.  **Diseño Orientado a IA:** Implementación de esquemas de colores (Fondo `#1E1E1E`, Acento `#007BFF`) y tipografía Roboto[cite: 1].
2.  **Inyección Dinámica:** El archivo `app.js` se conecta a la URL de Firebase mediante un `fetch` asíncrono, recorriendo el objeto JSON y generando *Template Literals* inyectados en el DOM[cite: 1].
3.  **Módulo Analítico:** El sistema incluye lógica matemática en tiempo real para calcular y mostrar el total de ventas, la edad promedio y el volumen total de clientes, asegurando que las distribuciones sean realistas y ofrezcan valor de negocio[cite: 1].

## 🚀 Cómo ejecutar el proyecto

1. Clona este repositorio o descarga los archivos (`index.html`, `styles.css`, `app.js`).
2. Abre `index.html` en tu navegador preferido (se recomienda usar una extensión como *Live Server* en VS Code).
3. Asegúrate de que tu base de datos de Firebase tenga las reglas de lectura públicas (`".read": true`) para el entorno de desarrollo o prueba.