from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import pandas as pd

def entrenar_arbol_decision(df, feature_cols, target_col, max_depth=4, random_state=42):
    """
    Entrena un clasificador de Árbol de Decisión.
    (Fase de Minería de Datos)
    
    Devuelve:
        modelo, X_test, y_test, y_pred, metricas
    """
    # Eliminar nulos en las columnas requeridas
    df_clean = df.dropna(subset=feature_cols + [target_col]).copy()
    
    if len(df_clean) < 10:
        return None, None, None, None, {"error": "No hay suficientes datos para entrenar el modelo (mínimo 10)."}
        
    X = df_clean[feature_cols]
    y = df_clean[target_col]
    
    # Separación en entrenamiento y prueba
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=random_state)
    
    # Inicialización y entrenamiento del modelo
    modelo = DecisionTreeClassifier(max_depth=max_depth, random_state=random_state)
    modelo.fit(X_train, y_train)
    
    # Predicción
    y_pred = modelo.predict(X_test)
    
    # Calcular métricas básicas
    metricas = {
        "exactitud": accuracy_score(y_test, y_pred),
        "precision": precision_score(y_test, y_pred, zero_division=0),
        "sensibilidad": recall_score(y_test, y_pred, zero_division=0),
        "f1": f1_score(y_test, y_pred, zero_division=0)
    }
    
    return modelo, X_test, y_test, y_pred, metricas
