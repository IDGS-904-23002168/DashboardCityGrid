import os
import requests
import pandas as pd
import streamlit as st
from dotenv import load_dotenv

# Cargar variables de entorno
load_dotenv()
API_BASE_URL = os.getenv("API_BASE_URL", "https://localhost:44394/").rstrip('/')

# Para propósitos de pruebas locales con localhost, evitamos la verificación SSL estricta.
# En un entorno de producción, verify debería ser True.
import urllib3
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

@st.cache_data(ttl=600, show_spinner=False)
def fetch_data(endpoint, fecha_filtro=None):
    """
    Realiza una petición GET a la API local y devuelve un DataFrame de Pandas.
    Usa caché de Streamlit para no saturar la API en cada interacción.
    
    Args:
        endpoint (str): Recurso a consultar (ej. '/api/lecturaresiduo')
        fecha_filtro (datetime o str): Fecha opcional para filtrar los registros.
    """
    url = f"{API_BASE_URL}{endpoint}"
    params = {}
    
    if fecha_filtro:
        url = f"{url}/filtrado"
        # La API espera el formato datetime. Formateamos a ISO 8601.
        if isinstance(fecha_filtro, str):
            params['fecha'] = fecha_filtro
        else:
            params['fecha'] = fecha_filtro.strftime('%Y-%m-%dT%H:%M:%S')

    try:
        response = requests.get(url, params=params, verify=False, timeout=10)
        response.raise_for_status()
        
        data = response.json()
        if data:
            df = pd.DataFrame(data)
            # Normalizar nombres de columnas: PascalCase → lowercase
            # La API .NET devuelve propiedades en PascalCase (ej. DistanciaCm, NivelLlenado)
            # pero el preprocessing espera snake_case (distanciacm, nivelllenado)
            df.columns = [col.lower() for col in df.columns]
            # Eliminar columnas que contienen objetos anidados (navigation properties)
            for col in df.columns:
                if df[col].dtype == 'object' and col not in ('nombre', 'descripcion', 'titulo', 'mensaje'):
                    sample = df[col].dropna()
                    if len(sample) > 0 and isinstance(sample.iloc[0], (dict, list)):
                        df.drop(columns=[col], inplace=True)
            return df
        else:
            # Retornar DataFrame vacío en lugar de None
            return pd.DataFrame()
            
    except requests.exceptions.ConnectionError:
        st.error(f"Error de conexión: No se pudo conectar a la API en {API_BASE_URL}. Asegúrate de que el servidor esté en ejecución.")
        return pd.DataFrame()
    except requests.exceptions.Timeout:
        st.error(f"Error: La petición a la API excedió el tiempo de espera (timeout) en {url}.")
        return pd.DataFrame()
    except requests.exceptions.HTTPError as err:
        st.error(f"Error HTTP: La API devolvió un estado de error al consultar {url}: {err}")
        return pd.DataFrame()
    except Exception as e:
        st.error(f"Error inesperado al consultar la API: {e}")
        return pd.DataFrame()

# Helper methods para las distintas entidades
def get_contenedores():
    return fetch_data('/api/contenedor')

def get_lecturas_residuos(fecha=None):
    return fetch_data('/api/lecturaresiduo', fecha_filtro=fecha)

def get_lecturas_agua(fecha=None):
    return fetch_data('/api/lecturaagua', fecha_filtro=fecha)

def get_alertas(fecha=None):
    return fetch_data('/api/alerta', fecha_filtro=fecha)

def get_mantenimientos(fecha=None):
    return fetch_data('/api/mantenimiento', fecha_filtro=fecha)
