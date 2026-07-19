import streamlit as st

# ─────────────────────────────────────────────────────────────────────────────
# Configuración de la página principal (entry point de la aplicación)
# ─────────────────────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="CityGrid KDD",
    page_icon="🏙️",
    layout="wide"
)

# ─── Sidebar: botón de regreso a la plataforma principal ─────────────────────
st.sidebar.link_button(
    "🏠 Volver a CityGrid",
    "http://localhost:4200",
    use_container_width=True
)
st.sidebar.markdown("---")

# ─── Contenido principal de bienvenida ───────────────────────────────────────
st.title("Módulo de Minería de Datos (KDD) - Ciudad Inteligente")

st.markdown("""
Bienvenido al módulo de **Minería de Datos (Knowledge Discovery in Databases)** de la plataforma CityGrid.
Este módulo se conecta a la API de la plataforma para extraer conocimientos ocultos en los datos recolectados por los sensores IoT (Contenedores, Agua, Iluminación, etc.).

### 🔍 ¿Qué es el proceso KDD?
El descubrimiento de conocimiento en bases de datos consta de 5 fases principales que hemos implementado a lo largo de este sistema:

1. **Selección de Datos:** Extraer los datos desde la API filtrando lo que nos interesa analizar.
2. **Preprocesamiento:** Limpieza de datos nulos, atípicos, y creación de variables útiles (ej. hora del día).
3. **Transformación / Minería de Datos:** Aplicación de algoritmos de Machine Learning (Árboles de Decisión, Regresión Logística) para buscar patrones.
4. **Interpretación y Evaluación:** Evaluar qué tan buenos son nuestros modelos mediante métricas y comprender qué variables tienen peso real.
5. **Uso del Conocimiento:** Generar reportes e insights accionables para la toma de decisiones.


""")

st.info("ℹ️ Modulo de analisis de datos, ayudando a predecir fallas, optimizar mantenimientos y rutas de recolección.")
