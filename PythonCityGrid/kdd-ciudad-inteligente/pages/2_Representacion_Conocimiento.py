# =============================================================================
# MÓDULO 2: Representación del Conocimiento
# =============================================================================
# Propósito: Cubrir la Fase 3 del proceso KDD (Minería de Datos).
# Se entrena un modelo de Árbol de Decisión para predecir si un contenedor
# de residuos alcanzará nivel crítico (>80% de llenado), representando así
# el conocimiento descubierto en forma de reglas de decisión visualizables.
#
# Librerías empleadas:
#   - pandas       : manipulación del DataFrame limpio.
#   - matplotlib   : renderizado del árbol de decisión con plot_tree().
#   - seaborn      : heatmap de correlaciones entre variables numéricas.
#   - sklearn.tree : DecisionTreeClassifier + plot_tree para la minería.
# =============================================================================

import streamlit as st
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.tree import plot_tree
import sys
import os

# Agrega la raíz del proyecto al path para importar módulos locales
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from services import api_client
from data import preprocessing
from models.decision_tree import entrenar_arbol_decision

# ─── Configuración de página ──────────────────────────────────────────────────
st.set_page_config(page_title="Módulo 2: Conocimiento", page_icon="🧠", layout="wide")

# ─── Sidebar: botón de regreso a la plataforma principal ─────────────────────
st.sidebar.link_button(
    "🏠 Volver a CityGrid",
    "http://localhost:4200",
    use_container_width=True
)
st.sidebar.markdown("---")

# ─── Encabezado ───────────────────────────────────────────────────────────────
st.title("Módulo 2: Representación del Conocimiento")

st.markdown("""
**Librerías utilizadas:** `pandas`, `matplotlib.pyplot`, `seaborn`, `sklearn.tree` (DecisionTreeClassifier, plot_tree), `sklearn.model_selection` (train_test_split)
""")

st.markdown("""
### Fase 3: Minería de Datos y Descubrimiento de Patrones
En esta fase nos enfocamos en **Representar el Conocimiento** descubierto. El objetivo es entrenar un modelo de Machine Learning (Árbol de Decisión) que logre predecir si un contenedor de residuos está en riesgo de llenarse (Nivel Crítico > 80%).

Usaremos variables como la distancia medida por el sensor y la hora del día para que el algoritmo aprenda las reglas implícitas del comportamiento ciudadano.
""")

# ─── Botón principal: descarga datos y entrena el modelo ─────────────────────
if st.button("Ejecutar Análisis y Modelo sobre Contenedores"):
    with st.spinner("Descargando datos recientes de residuos y entrenando modelo..."):
        # Obtenemos lecturas de sensores y los metadatos de los contenedores
        df_raw = api_client.get_lecturas_residuos()
        df_extras = api_client.get_contenedores()
        
    if df_raw.empty:
        st.error("No se pudieron cargar los datos de lectura de residuos desde la API.")
    else:
        # ── Preprocesamiento ──────────────────────────────────────────────────
        # La función agrega las columnas: hora_del_dia, dia_semana, nivel_critico
        df_clean = preprocessing.preprocesar_lecturas_residuos(df_raw, df_extras)
        
        # ── Paso 1: Vista de las variables de entrada ─────────────────────────
        st.subheader("1. Variables a considerar para el modelo")
        st.write("Datos de entrada limpios:")
        # Mostramos solo las columnas relevantes para el modelo
        st.dataframe(df_clean[['idcontenedor', 'distanciacm', 'nivelllenado', 'hora_del_dia', 'nivel_critico']].head())
        
        # ── Paso 2: Mapa de correlaciones con Seaborn ─────────────────────────
        st.subheader("2. Correlaciones de las variables (Seaborn Heatmap)")
        st.info("🔥 **seaborn** — `sns.heatmap(df.corr(), annot=True)` — Muestra estadísticamente la fuerza y dirección de la relación entre todas las variables numéricas del sistema.")
        
        fig, ax = plt.subplots(figsize=(8, 6))
        # Filtramos solo columnas numéricas para calcular la matriz de correlación de Pearson
        num_cols = df_clean.select_dtypes(include=['float64', 'int64', 'int32']).columns
        sns.heatmap(df_clean[num_cols].corr(), annot=True, cmap="coolwarm", fmt=".2f", ax=ax)
        st.pyplot(fig)
        
        # ── Paso 3: Entrenamiento del Árbol de Decisión ───────────────────────
        st.subheader("3. Entrenamiento del Modelo: Árbol de Decisión")
        st.info("🌳 **sklearn.tree** — `DecisionTreeClassifier`, `plot_tree()` — Representa el conocimiento entrenando un modelo y graficando sus reglas de clasificación jerárquica.")
        
        # Features (X): variables predictoras que el algoritmo usará para aprender
        features = ['distanciacm', 'hora_del_dia', 'dia_semana']
        # Si existe el tipo de residuo, lo incluimos como feature adicional
        if 'idtiporesiduo' in df_clean.columns:
            features.append('idtiporesiduo')
            
        # Target (Y): variable que queremos predecir (0=normal, 1=crítico)
        target = 'nivel_critico'
        
        st.write(f"**Variables Predictoras (X):** {', '.join(features)}")
        st.write(f"**Variable Objetivo (Y):** {target}")
        
        # Llamamos al wrapper que hace train_test_split (80/20) y ajusta el modelo
        modelo, X_test, y_test, y_pred, metricas = entrenar_arbol_decision(df_clean, features, target)
        
        if modelo is None:
            st.error(metricas.get("error", "Error desconocido al entrenar el modelo."))
        else:
            st.success("✅ Modelo entrenado exitosamente con el 80% de los datos (el 20% se reservó para pruebas).")
            st.write(f"**Exactitud inicial sobre pruebas:** {metricas.get('exactitud'):.2%}")
            
            # ── Paso 4: Visualización del árbol con matplotlib ─────────────────
            st.subheader("4. Visualización de Reglas de Decisión")
            st.info("El Árbol de Decisión permite extraer el conocimiento en forma de reglas SI/ENTONCES. Los nodos muestran qué variable y umbral separan mejor a los contenedores críticos de los normales.")
            
            fig_tree, ax_tree = plt.subplots(figsize=(20, 10))
            # max_depth=3 para limitar la profundidad y mejorar la legibilidad visual
            plot_tree(modelo, feature_names=features, class_names=["Normal", "Crítico"], filled=True, ax=ax_tree, max_depth=3, fontsize=10)
            st.pyplot(fig_tree)
            
            st.markdown("""
            **Interpretación Básica:**
            Sigue las flechas. Si la condición en la caja superior es Verdadera (True), vas hacia la izquierda, si es Falsa (False), hacia la derecha. El color más intenso indica mayor certeza hacia la clase correspondiente.
            """)
