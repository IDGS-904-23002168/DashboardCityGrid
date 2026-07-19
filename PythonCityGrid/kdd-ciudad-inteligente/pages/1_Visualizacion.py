# =============================================================================
# MÓDULO 1: Presentación y Visualización de Datos
# =============================================================================
# Propósito: Cubrir las fases 1 (Selección) y 2 (Preprocesamiento) del proceso
# KDD, y generar visualizaciones exploratorias con las librerías del ecosistema
# de análisis de datos de Python.
#
# Librerías empleadas:
#   - pandas       : carga, filtrado y manipulación del DataFrame.
#   - matplotlib   : gráficos estáticos de líneas para series temporales.
#   - seaborn      : mapa de calor (heatmap) para cruces bivariados.
#   - plotly.express: gráfico de dispersión interactivo con zoom y hover.
# =============================================================================

import streamlit as st
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import sys
import os

# Agrega la raíz del proyecto al path para poder importar módulos locales
# (services, data, utils) sin importar desde qué directorio se ejecute.
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from services import api_client
from data import preprocessing

# ─── Configuración de página ──────────────────────────────────────────────────
st.set_page_config(page_title="Módulo 1: Visualización", page_icon="📊", layout="wide")

# ─── Sidebar: botón de regreso a la plataforma principal ─────────────────────
st.sidebar.link_button(
    "🏠 Volver a CityGrid",
    "http://localhost:4200",
    use_container_width=True
)
st.sidebar.markdown("---")

# ─── Encabezado y controles de filtrado en el sidebar ────────────────────────
st.title("Módulo 1: Presentación y Visualización de Datos")
st.markdown("""
**Librerías utilizadas:** `pandas`, `numpy`, `matplotlib.pyplot`, `seaborn`, `plotly.express`
""")
st.markdown("""
En este módulo cubrimos las primeras fases del proceso KDD:
1. **Selección de Datos**: Obtenemos datos en vivo desde la API de la Ciudad Inteligente.
2. **Preprocesamiento**: Limpiamos y preparamos los datos para análisis.
3. **Exploración**: Visualizamos comportamientos usando gráficas interactivas para entender mejor qué está sucediendo en la ciudad.
""")

# ── Fase 1: Selección — controles para elegir la fuente y filtrar por fecha ──
st.sidebar.header("Opciones de Filtrado (Fase 1: Selección)")

# Selectbox: elige qué endpoint de la API se consultará
fuente_datos = st.sidebar.selectbox("Seleccione la fuente de datos:", 
                                    ["Residuos (Contenedores)", "Agua (Tanques)", "Mantenimientos", "Alertas"])

# Date input: permite filtrar registros a partir de una fecha específica.
# Si no se selecciona ninguna, fecha_filtro queda en None y la API devuelve todo.
fecha_inicio = st.sidebar.date_input("Fecha a partir de la cual consultar", value=None)
fecha_filtro = fecha_inicio.strftime('%Y-%m-%d') if fecha_inicio else None

# ─── Botón de consulta: dispara la llamada a la API ──────────────────────────
if st.sidebar.button("Consultar API"):
    with st.spinner("Conectando con la plataforma y extrayendo datos..."):
        # Inicializamos DataFrames vacíos para evitar referencias nulas
        df, df_extras = pd.DataFrame(), pd.DataFrame()
        
        # ── Rama: Residuos ────────────────────────────────────────────────────
        # get_lecturas_residuos  → lecturas de nivel de llenado de contenedores.
        # get_contenedores       → metadatos de cada contenedor (capacidad, zona).
        # Ambos se guardan en session_state para persistir entre reruns.
        if fuente_datos == "Residuos (Contenedores)":
            df = api_client.get_lecturas_residuos(fecha_filtro)
            df_extras = api_client.get_contenedores()
            st.session_state['df_crudo'] = df
            st.session_state['df_crudo_extras'] = df_extras
            st.session_state['fuente'] = fuente_datos
            
        # ── Rama: Agua ────────────────────────────────────────────────────────
        # get_lecturas_agua → niveles de los tanques de agua municipales.
        elif fuente_datos == "Agua (Tanques)":
            df = api_client.get_lecturas_agua(fecha_filtro)
            st.session_state['df_crudo'] = df
            st.session_state['fuente'] = fuente_datos
            
        # ── Rama: Mantenimientos ──────────────────────────────────────────────
        # get_mantenimientos → órdenes de mantenimiento registradas.
        elif fuente_datos == "Mantenimientos":
            df = api_client.get_mantenimientos(fecha_filtro)
            st.session_state['df_crudo'] = df
            st.session_state['fuente'] = fuente_datos
            
        # ── Rama: Alertas ─────────────────────────────────────────────────────
        # get_alertas → alertas generadas por los sensores IoT.
        elif fuente_datos == "Alertas":
            df = api_client.get_alertas(fecha_filtro)
            st.session_state['df_crudo'] = df
            st.session_state['fuente'] = fuente_datos

# =============================================================================
# SECCIÓN DE RESULTADOS
# Solo se ejecuta si ya hay datos almacenados en session_state (persistencia
# entre reruns de Streamlit sin volver a llamar a la API).
# =============================================================================
if 'df_crudo' in st.session_state and not st.session_state['df_crudo'].empty:
    df_raw = st.session_state['df_crudo']
    fuente = st.session_state['fuente']
    
    st.success(f"✅ Datos cargados correctamente. Se obtuvieron **{len(df_raw)}** registros.")
    
    # ── Fase 1: Exploración cruda con pandas ─────────────────────────────────
    st.subheader("1. Exploración de Datos Crudos (Fase 1: Selección)")
    st.info("📦 **pandas** — `df.shape`, `df.info()`, `df['col'].value_counts()` — Estructura los datos en DataFrame, muestra dimensiones, tipos y nulos.")
    # Muestra las primeras 5 filas para una inspección rápida
    st.dataframe(df_raw.head())
    
    with st.expander("Ver Resumen Estadístico (df.shape & df.info)"):
        col1, col2 = st.columns(2)
        col1.write(f"**Filas, Columnas:** {df_raw.shape}")
        
        # Construimos manualmente un resumen de dtypes y valores no nulos
        # equivalente a df.info() pero renderizable como tabla en Streamlit
        buffer = []
        for col in df_raw.columns:
            non_nulls = df_raw[col].count()
            dtype = df_raw[col].dtype
            buffer.append({"Columna": col, "No Nulos": non_nulls, "Tipo": str(dtype)})
        col2.dataframe(pd.DataFrame(buffer))

    # ── Fase 2: Preprocesamiento ──────────────────────────────────────────────
    st.subheader("2. Preprocesamiento (Fase 2)")
    st.info("🐼 **pandas** — `pd.to_datetime()`, `dropna()`, `merge()` — Limpieza de nulos, conversión de fechas, creación de variables derivadas (hora, día_semana, nivel_crítico).")
    
    if fuente == "Residuos (Contenedores)":
        # Recuperamos los metadatos del contenedor (pueden haber quedado en session_state)
        df_extras = st.session_state.get('df_crudo_extras', None)
        # La función de preprocesamiento agrega columnas: hora_del_dia, nivel_critico, dia_semana
        df_clean = preprocessing.preprocesar_lecturas_residuos(df_raw, df_extras)
        
        st.write("Datos después del preprocesamiento (se agregaron `hora_del_dia` y `nivel_critico`):")
        st.dataframe(df_clean.head())
        
        # ── Fase 3: Visualización exploratoria con 3 librerías distintas ─────
        st.subheader("3. Visualización Exploratoria")
        
        tab1, tab2, tab3 = st.tabs(["Tendencia Temporal (Matplotlib)", "Mapa de Calor (Seaborn)", "Correlación Interactiva (Plotly)"])
        
        # ── Tab 1: Matplotlib — gráfico de líneas ─────────────────────────────
        with tab1:
            st.markdown("#### Tendencia temporal de lecturas críticas por hora")
            st.info("📈 **matplotlib.pyplot** — `plt.plot()` — Gráfico de líneas para mostrar tendencias temporales (eventos agrupados por hora del día).")
            if 'hora_del_dia' in df_clean.columns and 'nivel_critico' in df_clean.columns:
                # Filtramos solo las lecturas donde nivel_critico==1 y agrupamos por hora
                criticos_por_hora = df_clean[df_clean['nivel_critico'] == 1].groupby('hora_del_dia').size()
                
                fig, ax = plt.subplots(figsize=(10, 4))
                ax.plot(criticos_por_hora.index, criticos_por_hora.values, marker='o', linestyle='-', color='r')
                ax.set_title("Cantidad de reportes con Nivel de Llenado Crítico (>80%) por Hora")
                ax.set_xlabel("Hora del Día")
                ax.set_ylabel("Frecuencia")
                ax.grid(True)
                st.pyplot(fig)
            else:
                st.warning("No hay suficientes datos limpios para graficar.")
                
        # ── Tab 2: Seaborn — heatmap bivariado ────────────────────────────────
        with tab2:
            st.markdown("#### Frecuencia de lectura por contenedor y hora del día")
            st.info("🔥 **seaborn** — `sns.heatmap(pd.crosstab())` — Mapa de calor que cruza dos variables (contenedor vs. hora) para detectar puntos críticos.")
            if 'hora_del_dia' in df_clean.columns and 'idcontenedor' in df_clean.columns:
                # pd.crosstab genera una tabla de frecuencia cruzada: filas=contenedor, columnas=hora
                tabla_cruzada = pd.crosstab(df_clean['idcontenedor'], df_clean['hora_del_dia'])
                fig2, ax2 = plt.subplots(figsize=(10, 5))
                sns.heatmap(tabla_cruzada, cmap="YlGnBu", annot=True, ax=ax2)
                ax2.set_title("Heatmap: Actividad de Contenedores por Hora")
                st.pyplot(fig2)
                
        # ── Tab 3: Plotly — dispersión interactiva ────────────────────────────
        with tab3:
            st.markdown("#### Relación entre Distancia (Sensor) y Nivel de Llenado")
            st.info("📊 **plotly.express** — `px.scatter()` — Gráfico de dispersión interactivo con zoom, hover y colores por categoría.")
            if 'distanciacm' in df_clean.columns and 'nivelllenado' in df_clean.columns:
                # color="nivel_critico" colorea los puntos: 0=normal, 1=crítico
                fig3 = px.scatter(df_clean, x="distanciacm", y="nivelllenado", color="nivel_critico",
                                  hover_data=["idcontenedor", "hora_del_dia"],
                                  title="Distancia vs Nivel Llenado (Interactivo)",
                                  color_continuous_scale="Reds")
                st.plotly_chart(fig3, use_container_width=True)
    
    # ── Caso especial: fuente = Alertas ───────────────────────────────────────
    elif fuente == "Alertas":
        st.info("📊 **plotly.express** — `px.bar()` — Gráfico de barras interactivo mostrando cantidad de alertas por sistema.")
        df_clean = preprocessing.preprocesar_alertas(df_raw)
        st.write("Datos procesados:")
        st.dataframe(df_clean.head())
        
        if 'idsistema' in df_clean.columns:
            # Contamos alertas por sistema y las mostramos como barras
            conteo_sistemas = df_clean['idsistema'].value_counts().reset_index()
            conteo_sistemas.columns = ['ID Sistema', 'Cantidad de Alertas']
            fig = px.bar(conteo_sistemas, x='ID Sistema', y='Cantidad de Alertas', title="Alertas por Sistema", color='Cantidad de Alertas')
            st.plotly_chart(fig, use_container_width=True)

# ─── Estados alternativos ─────────────────────────────────────────────────────
elif 'df_crudo' in st.session_state and st.session_state['df_crudo'].empty:
    # La API respondió pero sin registros para los filtros seleccionados
    st.warning("⚠️ La API no devolvió datos para los filtros seleccionados, o el endpoint no está disponible.")
else:
    # Estado inicial: el usuario todavía no ha ejecutado ninguna consulta
    st.info("Selecciona datos.")
