import streamlit as st


def _icon(path_d: str, extra_path_d: str = "") -> str:
    extra = f'<path stroke-linecap="round" stroke-linejoin="round" d="{extra_path_d}"></path>' if extra_path_d else ""
    return (
        f'<svg style="width:1.25rem;height:1.25rem;flex-shrink:0;" fill="none" stroke="currentColor" '
        f'stroke-width="2" viewBox="0 0 24 24">'
        f'<path stroke-linecap="round" stroke-linejoin="round" d="{path_d}"></path>{extra}</svg>'
    )


def _link(href: str, label: str, icon_d: str, extra_d: str = "", target: str = "_blank",
          active: bool = False, badge: str = "") -> str:
    cls = ' class="cg-active"' if active else ""
    badge_html = f'<span class="cg-badge">{badge}</span>' if badge else ""
    return (
        f'<a href="{href}" target="{target}"{cls}>'
        f'<div class="cg-link-content">{_icon(icon_d, extra_d)}{label}</div>'
        f'{badge_html}</a>'
    )


def render_sidebar(active_page: str = ""):
    """
    Renderiza el sidebar personalizado de CityGrid en la aplicación Streamlit.
    
    Parámetros:
        active_page: Identificador de la página activa para resaltarla.
                     Valores válidos: 'home', 'viz', 'rep', 'eval'
    """

    css = """
<style>
[data-testid="stSidebarNav"] { display: none !important; }
[data-testid="stSidebar"] > div:first-child { background-color: #0b1121 !important; padding: 0 !important; }
.cg-wrap { font-family: ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif; color: white; padding: 1.5rem 1rem 1rem 1rem; }
.cg-logo { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem; }
.cg-logo svg { width: 2rem; height: 2rem; color: #0d9488; flex-shrink: 0; }
.cg-logo h1 { font-size: 1.125rem; font-weight: 700; margin: 0; line-height: 1.2; color: white; }
.cg-logo p { font-size: 0.75rem; color: #9ca3af; margin: 0; font-weight: 500; }
.cg-section { margin-bottom: 1.5rem; }
.cg-section-title { font-size: 0.6rem; font-weight: 700; color: #6b7280; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 0.5rem; padding: 0 0.5rem; }
.cg-wrap a { text-decoration: none !important; color: #9ca3af; display: flex; align-items: center; justify-content: space-between; padding: 0.55rem 0.6rem; border-radius: 0.5rem; font-size: 0.8rem; transition: background 0.18s, color 0.18s; margin-bottom: 0.15rem; }
.cg-link-content { display: flex; align-items: center; gap: 0.65rem; }
.cg-wrap a:hover { background-color: #1f2937 !important; color: white !important; }
.cg-wrap a.cg-active { background-color: #0d9488 !important; color: white !important; font-weight: 600; }
.cg-badge { background-color: #ef4444; color: white !important; font-size: 0.6rem; font-weight: 700; padding: 0.1rem 0.45rem; border-radius: 9999px; }
.cg-divider { border: none; border-top: 1px solid #1f2937; margin: 0.5rem 0 1rem 0; }
.cg-profile { display: flex; align-items: center; gap: 0.75rem; padding: 0.85rem 0.75rem; background-color: #071317; border-radius: 0.5rem; border-top: 1px solid #1f2937; margin-top: 0.5rem; }
.cg-avatar { width: 2.5rem; height: 2.5rem; border-radius: 0.5rem; background-color: rgba(13,148,136,0.2); border: 1px solid rgba(13,148,136,0.4); display: flex; align-items: center; justify-content: center; color: #0d9488 !important; font-weight: 700; font-size: 0.875rem; flex-shrink: 0; }
.cg-profile-info h2 { font-size: 0.75rem; font-weight: 600; color: #e5e7eb !important; margin: 0; line-height: 1.3; }
.cg-profile-info p { font-size: 0.625rem; color: #9ca3af !important; margin: 0; }
</style>
"""

    # Íconos SVG (paths)
    IC_DASHBOARD  = "M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"
    IC_HOME       = "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    IC_VIZ        = "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    IC_BRAIN      = "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    IC_EVAL       = "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    IC_RESIDUOS   = "M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H19M9 11l3 3L22 4"
    IC_LUZ        = "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    IC_AGUA       = "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
    IC_ALERTA     = "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    IC_MANT_1     = "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    IC_MANT_2     = "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    IC_DISPOS     = "M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.571V11a4 4 0 118 0v.571c0 2.222.75 4.31 2.019 6.002l.06.08a13.917 13.917 0 00-2.752 9.57M9 11.571a12.086 12.086 0 012.752-9.57M9 11.571c-2.752 9.57-2.752 9.57 0 0z"
    IC_USERS      = "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z"

    BASE = "http://localhost:4200"

    sections = [
        # PRINCIPAL
        '<div class="cg-section">',
        '<span class="cg-section-title">Principal</span>',
        _link(f"{BASE}/dashboard", "Dashboard General", IC_DASHBOARD),
        '</div>',

        # ANÁLISIS KDD
        '<div class="cg-section">',
        '<span class="cg-section-title">Análisis KDD</span>',
        _link("/", "Inicio / Gráficas", IC_HOME, target="_self", active=(active_page == "home")),
        _link("/Visualizacion", "1. Visualización", IC_VIZ, target="_self", active=(active_page == "viz")),
        _link("/Representacion_Conocimiento", "2. Rep. Conocimiento", IC_BRAIN, target="_self", active=(active_page == "rep")),
        _link("/Evaluacion_Modelos", "3. Evaluación Modelos", IC_EVAL, target="_self", active=(active_page == "eval")),
        '</div>',

        # MÓDULOS
        '<div class="cg-section">',
        '<span class="cg-section-title">Módulos</span>',
        _link(f"{BASE}/residuos", "Gestión de Residuos", IC_RESIDUOS, badge="1"),
        _link(f"{BASE}/alumbrado", "Alumbrado Inteligente", IC_LUZ),
        _link(f"{BASE}/agua", "Sistema de Agua", IC_AGUA),
        '</div>',

        # MONITOREO
        '<div class="cg-section">',
        '<span class="cg-section-title">Monitoreo</span>',
        _link(f"{BASE}/alertas", "Centro de Alertas", IC_ALERTA),
        _link(f"{BASE}/mantenimiento", "Módulo de Mantenimiento", IC_MANT_1, extra_d=IC_MANT_2),
        _link(f"{BASE}/dispositivos", "Estado Dispositivos IoT", IC_DISPOS),
        '</div>',

        # ADMINISTRACIÓN
        '<div class="cg-section">',
        '<span class="cg-section-title">Administración</span>',
        _link(f"{BASE}/usuarios", "Gestión de Usuarios", IC_USERS),
        '</div>',
    ]

    logo_svg = (
        '<svg style="width:2rem;height:2rem;color:#0d9488;" fill="none" stroke="currentColor" '
        'stroke-width="2.5" viewBox="0 0 24 24">'
        '<path stroke-linecap="round" stroke-linejoin="round" '
        'd="M12 3v18m9-9H3M5.318 7.07l13.364 9.86m-13.364 0l13.364-9.86M9 9h6v6H9V9z"></path></svg>'
    )

    logo = (
        '<div class="cg-logo">'
        + logo_svg
        + '<div><h1>CityGrid</h1><p>Ciudad Inteligente</p></div>'
        '</div>'
    )

    profile = (
        '<div class="cg-profile">'
        '<div class="cg-avatar">AD</div>'
        '<div class="cg-profile-info">'
        '<h2>Administrador</h2>'
        '<p>admin@citygrid.mx</p>'
        '</div></div>'
    )

    nav_html = logo + "".join(sections) + profile

    full_html = (
        css
        + '<div class="cg-wrap">'
        + nav_html
        + '</div>'
    )

    st.markdown(full_html, unsafe_allow_html=True)
