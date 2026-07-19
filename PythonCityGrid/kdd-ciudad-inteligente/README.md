# CityGrid KDD - Módulo de Minería de Datos

Este es el módulo de Minería de Datos (Knowledge Discovery in Databases) diseñado para la plataforma CityGrid.
Utiliza **Streamlit** para proveer una interfaz interactiva y modelos de Machine Learning (Scikit-Learn) para extraer conocimiento a partir de los datos recolectados por los dispositivos IoT de la ciudad (Contenedores, Tanques, Mantenimientos).

## Fases del KDD Cubiertas

1. **Selección:** Elección del dominio, filtrado por fechas y descarga de datos a través de la API REST local.
2. **Preprocesamiento:** Limpieza de datos (nulos, outliers), unificación de formatos de fecha y creación de variables (Feature Engineering).
3. **Minería de Datos:** Entrenamiento de modelos predictivos (Árbol de Decisión, Regresión Logística).
4. **Interpretación y Evaluación:** Comparación de modelos con Métricas Clave y Matriz de Confusión.
5. **Uso del Conocimiento:** Exportación de reportes y generación de insights para tomar decisiones operativas.

## Requisitos y Configuración

### 1. Entorno Virtual y Dependencias
Se recomienda usar un entorno virtual (venv o conda) con Python 3.11+:
```bash
python -m venv venv
venv\Scripts\activate  # En Windows
pip install -r requirements.txt
```

### 2. Archivo de Entorno (.env)
El sistema se conecta a una API externa. Renombra `.env.example` a `.env` o crea un archivo `.env` en este directorio con el siguiente contenido:
```env
API_BASE_URL=https://localhost:44394/
```
*(Nota: El código está configurado actualmente para aceptar certificados SSL autofirmados con propósitos de desarrollo `verify=False`)*

## Ejecución

Para iniciar la interfaz web de Streamlit, ejecuta el siguiente comando estando en la carpeta raíz del módulo:

```bash
streamlit run app.py
```

La aplicación se abrirá en el navegador por defecto (usualmente en `http://localhost:8501`).
