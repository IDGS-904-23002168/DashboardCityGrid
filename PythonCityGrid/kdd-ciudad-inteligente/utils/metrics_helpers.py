import matplotlib.pyplot as plt
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
import streamlit as st

def mostrar_metricas(metricas):
    """
    Muestra las métricas de clasificación en tarjetas de Streamlit.
    (Fase de Interpretación / Evaluación)
    """
    if not metricas:
        st.warning("No hay métricas disponibles.")
        return
        
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.metric("Exactitud (Accuracy)", f"{metricas.get('exactitud', 0):.2%}")
    with col2:
        st.metric("Precisión (Precision)", f"{metricas.get('precision', 0):.2%}")
    with col3:
        st.metric("Sensibilidad (Recall)", f"{metricas.get('sensibilidad', 0):.2%}")
    with col4:
        st.metric("F1-Score", f"{metricas.get('f1', 0):.2%}")

def graficar_matriz_confusion(y_true, y_pred, display_labels=["No Crítico", "Crítico"]):
    """
    Genera y devuelve el objeto Figure de Matplotlib para la Matriz de Confusión.
    """
    cm = confusion_matrix(y_true, y_pred)
    fig, ax = plt.subplots(figsize=(6, 4))
    disp = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=display_labels)
    disp.plot(cmap=plt.cm.Blues, ax=ax)
    return fig

def interpretar_metricas(metricas):
    """
    Genera un texto interpretativo sobre el modelo basado en sus métricas.
    """
    acc = metricas.get("exactitud", 0)
    rec = metricas.get("sensibilidad", 0)
    
    texto = f"El modelo alcanzó una exactitud del **{acc:.2%}**, lo que indica qué porcentaje de sus predicciones fueron correctas. "
    
    if rec > 0.8:
        texto += f"Destaca su sensibilidad del **{rec:.2%}**, lo cual es excelente porque logra detectar la gran mayoría de los casos reales de riesgo crítico (falsos negativos muy bajos)."
    elif rec > 0.6:
        texto += f"Su sensibilidad es del **{rec:.2%}**, aceptable pero podría mejorar para no dejar pasar casos críticos sin detectar."
    else:
        texto += f"Su sensibilidad es muy baja (**{rec:.2%}**). Esto es problemático en escenarios de alertas, ya que el modelo falla en identificar muchos de los verdaderos riesgos."
        
    return texto
