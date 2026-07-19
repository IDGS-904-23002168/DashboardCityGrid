# =============================================================================
# MÓDULO 3: Evaluación de Modelos y Uso del Conocimiento
# =============================================================================
# Propósito: Cubrir las Fases 4 (Interpretación/Evaluación) y 5 (Uso del
# Conocimiento) del proceso KDD.
#
# Se comparan dos clasificadores entrenados sobre los mismos datos:
#   A) Árbol de Decisión   — modelo basado en reglas jerárquicas.
#   B) Regresión Logística — modelo lineal probabilístico.
#
# Métricas utilizadas (sklearn.metrics):
#   - accuracy_score     : proporción de predicciones correctas.
#   - precision_score    : de los predichos positivos, cuántos eran realmente positivos.
#   - recall_score       : de los positivos reales, cuántos fueron detectados.
#   - f1_score           : media armónica entre precision y recall.
#   - confusion_matrix + ConfusionMatrixDisplay: tabla de verdaderos/falsos positivos y negativos.
# =============================================================================

import streamlit as st
import sys
import os

# Agrega la raíz del proyecto al path para importar módulos locales
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from services import api_client
from data import preprocessing
from models.decision_tree import entrenar_arbol_decision
from models.logistic_regression import entrenar_regresion_logistica
from utils import metrics_helpers

# ─── Configuración de página ──────────────────────────────────────────────────
st.set_page_config(page_title="Módulo 3: Evaluación", page_icon="📈", layout="wide")

# ─── Sidebar: botón de regreso a la plataforma principal ─────────────────────
st.sidebar.link_button(
    "🏠 Volver a CityGrid",
    "http://localhost:4200",
    use_container_width=True
)
st.sidebar.markdown("---")

# ─── Encabezado ───────────────────────────────────────────────────────────────
st.title("Módulo 3: Evaluación de Modelos y Uso del Conocimiento")

st.markdown("""
**Librerías utilizadas:** `pandas`, `numpy`, `matplotlib.pyplot`, `sklearn.model_selection` (train_test_split), `sklearn.linear_model` (LogisticRegression), `sklearn.metrics` (accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, ConfusionMatrixDisplay)
""")

st.markdown("""
### Fase 4 y 5 del Proceso KDD
- **Interpretación / Evaluación (Fase 4):** Aquí medimos objetivamente qué tan buenos son nuestros modelos predictivos utilizando métricas clave y la Matriz de Confusión.
- **Uso del Conocimiento (Fase 5):** Transformamos los resultados numéricos en reportes legibles para apoyar la toma de decisiones (ej. priorizar recolección de basura).
""")

# ─── Botón principal: entrena ambos modelos y muestra la comparativa ──────────
if st.button("Evaluar y Comparar Modelos (Contenedores)"):
    with st.spinner("Cargando y procesando datos..."):
        # Obtenemos lecturas de sensores y metadatos de contenedores
        df_raw = api_client.get_lecturas_residuos()
        df_extras = api_client.get_contenedores()
        
    if df_raw.empty:
        st.error("No se pudieron cargar los datos de lectura de residuos desde la API.")
    else:
        # ── Preprocesamiento común para ambos modelos ─────────────────────────
        # Genera las columnas: hora_del_dia, dia_semana, nivel_critico
        df_clean = preprocessing.preprocesar_lecturas_residuos(df_raw, df_extras)
        
        # ── Definición de features y target ───────────────────────────────────
        # Features (X): variables predictoras disponibles en el dataset limpio
        features = ['distanciacm', 'hora_del_dia', 'dia_semana']
        # idtiporesiduo es opcional; solo se agrega si está presente en el dataset
        if 'idtiporesiduo' in df_clean.columns:
            features.append('idtiporesiduo')
        # Target (Y): 0 = normal, 1 = nivel crítico (>80% llenado)
        target = 'nivel_critico'
        
        # ── Paso 1: Entrenamiento de los dos modelos ──────────────────────────
        st.subheader("1. Entrenamiento y Resultados (Árbol de Decisión vs Regresión Logística)")
        st.info("🧪 **sklearn.model_selection** — `train_test_split()` separa datos en entrenamiento/prueba. **sklearn.linear_model** — `LogisticRegression()` entrena el clasificador.")
        
        col1, col2 = st.columns(2)
        
        # Modelo A: Árbol de Decisión
        # Retorna: modelo, X_test, y_test, y_pred y un dict con métricas
        mod_tree, _, y_test_t, y_pred_t, met_tree = entrenar_arbol_decision(df_clean, features, target)
        
        # Modelo B: Regresión Logística
        # Mismo contrato que el Árbol para facilitar la comparación directa
        mod_log, _, y_test_l, y_pred_l, met_log = entrenar_regresion_logistica(df_clean, features, target)
        
        # ── Columna izquierda: resultados del Árbol de Decisión ───────────────
        with col1:
            st.markdown("#### Modelo A: Árbol de Decisión")
            st.caption("📦 **sklearn.metrics** — `accuracy_score`, `precision_score`, `recall_score`, `f1_score`, `ConfusionMatrixDisplay` — Miden exactitud, precisión, sensibilidad y F1-score comparando predicciones vs. reales.")
            if mod_tree:
                # mostrar_metricas imprime las 4 métricas como st.metric cards
                metrics_helpers.mostrar_metricas(met_tree)
                st.markdown("**Matriz de Confusión**")
                # graficar_matriz_confusion usa ConfusionMatrixDisplay de sklearn
                fig_cm = metrics_helpers.graficar_matriz_confusion(y_test_t, y_pred_t)
                st.pyplot(fig_cm)
            else:
                st.warning("Error entrenando modelo A.")
        
        # ── Columna derecha: resultados de la Regresión Logística ─────────────
        with col2:
            st.markdown("#### Modelo B: Regresión Logística")
            st.caption("📦 **sklearn.metrics** — Mismas métricas (accuracy, precision, recall, f1) aplicadas al modelo de Regresión Logística para comparar rendimiento.")
            if mod_log:
                metrics_helpers.mostrar_metricas(met_log)
                st.markdown("**Matriz de Confusión**")
                fig_cml = metrics_helpers.graficar_matriz_confusion(y_test_l, y_pred_l)
                st.pyplot(fig_cml)
            else:
                st.warning("Error entrenando modelo B.")

        # ── Paso 2: Interpretación automática de las métricas (Fase 4) ────────
        st.subheader("2. Interpretación de la Evaluación (Fase 4)")
        st.info("La interpretación automatizada nos ayuda a entender las métricas de forma sencilla:")
        
        if mod_tree:
            st.write("**Sobre el Árbol de Decisión:**")
            # interpretar_metricas genera un texto narrativo legible para no-técnicos
            st.write(metrics_helpers.interpretar_metricas(met_tree))
            
        if mod_log:
            st.write("**Sobre la Regresión Logística:**")
            st.write(metrics_helpers.interpretar_metricas(met_log))

        # ── Paso 3: Uso del Conocimiento — Reporte accionable (Fase 5) ────────
        st.subheader("3. Uso del Conocimiento / Reporte (Fase 5)")
        st.success("""
        **Recomendaciones Accionables basadas en el Modelo:**
        1. **Optimización de Rutas:** Dado que el modelo predice altos riesgos en ciertos contenedores dependiendo de la hora del día y la distancia actual, se sugiere adelantar las rutas de recolección en los horarios donde la predicción marca *Crítico*.
        2. **Monitoreo Proactivo:** En lugar de esperar a que el sensor envíe un nivel > 80%, el sistema ahora puede alertar horas antes basándose en el comportamiento histórico aprendido por las reglas del Árbol de Decisión.
        """)
        
        # ── Exportar resultado: botón de descarga del dataset limpio ──────────
        # Permite al usuario descargar el DataFrame procesado en formato CSV
        # para análisis adicionales en herramientas externas (Excel, Power BI, etc.)
        st.download_button(
            label="Descargar Dataset Limpio (CSV)",
            data=df_clean.to_csv(index=False).encode('utf-8'),
            file_name='dataset_residuos_limpio.csv',
            mime='text/csv',
        )
