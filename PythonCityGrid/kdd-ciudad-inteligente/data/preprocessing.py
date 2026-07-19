import pandas as pd
import numpy as np

def preprocesar_lecturas_residuos(df_lecturas, df_contenedores=None):
    """
    Realiza la limpieza y transformación de los datos de lecturas de residuos.
    (Fase de Preprocesamiento del KDD)
    """
    if df_lecturas.empty:
        return df_lecturas
    
    df = df_lecturas.copy()
    
    # 1. Manejo de nulos y duplicados
    df.dropna(subset=['nivelllenado', 'distanciacm'], inplace=True)
    df.drop_duplicates(inplace=True)
    
    # 2. Conversión de tipos
    if 'fechahora' in df.columns:
        df['fechahora'] = pd.to_datetime(df['fechahora'], errors='coerce')
        # Limpiar registros donde la fecha es nula tras la conversión
        df.dropna(subset=['fechahora'], inplace=True)
        
        # 3. Creación de variables derivadas
        df['hora_del_dia'] = df['fechahora'].dt.hour
        df['dia_semana'] = df['fechahora'].dt.dayofweek # 0=Lunes, 6=Domingo
        
    # Variables derivadas adicionales
    if 'nivelllenado' in df.columns:
        df['nivelllenado'] = pd.to_numeric(df['nivelllenado'], errors='coerce')
        # Etiqueta binaria para clasificación: Riesgo crítico si el contenedor supera el 80%
        df['nivel_critico'] = (df['nivelllenado'] >= 80).astype(int)
    
    if 'distanciacm' in df.columns:
        df['distanciacm'] = pd.to_numeric(df['distanciacm'], errors='coerce')
        # Tratamiento básico de outliers (suponiendo que un contenedor mide máximo 200cm)
        df.loc[df['distanciacm'] > 250, 'distanciacm'] = np.nan
        df.dropna(subset=['distanciacm'], inplace=True)

    # Si se pasan los contenedores, podemos cruzar información (Merge)
    if df_contenedores is not None and not df_contenedores.empty and 'idcontenedor' in df.columns:
        df = df.merge(df_contenedores[['idcontenedor', 'idtiporesiduo']], on='idcontenedor', how='left')
        df['idtiporesiduo'].fillna(0, inplace=True) # Valor default
        
    return df

def preprocesar_alertas(df_alertas):
    """
    Transforma los datos de alertas para análisis.
    """
    if df_alertas.empty:
        return df_alertas
    
    df = df_alertas.copy()
    
    if 'fechahora' in df.columns:
        df['fechahora'] = pd.to_datetime(df['fechahora'], errors='coerce')
        df['hora_del_dia'] = df['fechahora'].dt.hour
        
    return df
