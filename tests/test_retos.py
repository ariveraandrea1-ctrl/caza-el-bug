"""Pruebas automáticas de Caza el Bug.

Abre el juego en un navegador del tamaño de un celular, juega cada reto
tocando todos sus bugs y revisa que el juego los cuente bien. También
revisa que un toque fuera de los bugs reste tiempo y que el menú abra
sin errores.

Requisitos:
    pip install pytest playwright
    playwright install chromium

Para correrlas, desde la carpeta del repositorio:
    pytest tests/
"""
import datetime
import os
import pathlib

import pytest
from playwright.sync_api import sync_playwright

JUEGO = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()

RETOS = [
    "banco", "mercadito", "vuelaya", "percha", "vanco", "stock", "money",
    "clima", "cinemax", "lingo", "rapidomi", "parche", "sabor", "glow",
    "fitpro", "pendientes", "galeria", "farmavida", "sonar", "urbanrutas",
    "patitas", "turnos", "alcancia", "agenda", "tinta", "pixel", "match",
    "empleo", "polla", "boleta", "codelab", "tuto",
]


@pytest.fixture(scope="module")
def navegador():
    with sync_playwright() as p:
        ruta = os.environ.get("CHROME_PATH")
        browser = p.chromium.launch(executable_path=ruta) if ruta else p.chromium.launch()
        yield browser
        browser.close()


@pytest.fixture
def pagina(navegador):
    page = navegador.new_page(viewport={"width": 375, "height": 812})
    errores = []
    page.on("pageerror", lambda e: errores.append(str(e)))
    # Una fecha en la que ya están desbloqueados todos los retos.
    page.clock.set_system_time(datetime.datetime(2027, 2, 1, 10, 0))
    page.goto(JUEGO)
    page.evaluate("localStorage.setItem('cazaelbug', JSON.stringify({seenTuto: 1, lang: 'es'}))")
    page.reload()
    yield page
    assert errores == [], f"Errores de JavaScript: {errores}"
    page.close()


def abrir_reto(page, reto_id):
    page.evaluate(
        """id => { const b = document.createElement('button');
                   b.dataset.go = id; document.body.appendChild(b);
                   b.click(); b.remove(); }""",
        reto_id,
    )
    page.click("#go")


@pytest.mark.parametrize("reto_id", RETOS)
def test_se_pueden_encontrar_todos_los_bugs(pagina, reto_id):
    abrir_reto(pagina, reto_id)
    bugs = pagina.query_selector_all("#screen [data-bug]")
    assert len(bugs) >= 2, "Cada reto debe tener al menos 2 bugs"
    for bug in bugs:
        bug.click(timeout=3000)
    pagina.wait_for_selector("#sheet.open", timeout=3000)
    resultado = pagina.inner_text("#resLine")
    assert resultado.startswith(f"{len(bugs)} de {len(bugs)} bugs"), resultado


def test_tocar_donde_no_hay_bug_resta_cinco_segundos(pagina):
    abrir_reto(pagina, "banco")
    pagina.click("#screen", position={"x": 20, "y": 140})
    pagina.wait_for_timeout(400)
    segundos = [int(x) for x in pagina.inner_text("#time").split(":")]
    assert segundos[0] * 60 + segundos[1] <= 85


def test_el_menu_pausa_el_tiempo(pagina):
    abrir_reto(pagina, "banco")
    pagina.wait_for_timeout(500)
    antes = pagina.inner_text("#time")
    pagina.click("#menuBtn")
    pagina.wait_for_timeout(2500)
    pagina.click("#menuClose")
    pagina.wait_for_timeout(300)
    assert pagina.inner_text("#time") == antes


def test_el_menu_se_abre_desde_los_resultados(pagina):
    abrir_reto(pagina, "banco")
    for bug in pagina.query_selector_all("#screen [data-bug]"):
        bug.click()
    pagina.wait_for_selector("#sheet.open")
    pagina.click("#resMenu")
    assert pagina.is_visible("#menuTitle")


def test_todos_los_retos_estan_en_ingles(pagina):
    pagina.evaluate("localStorage.setItem('cazaelbug', JSON.stringify({seenTuto: 1, lang: 'en'}))")
    pagina.reload()
    for reto_id in RETOS:
        abrir_reto(pagina, reto_id)
        descripcion = pagina.inner_text("#startDesc")
        assert "only in Spanish" not in descripcion, f"{reto_id} no está traducido"
        bugs = pagina.query_selector_all("#screen [data-bug]")
        for bug in bugs:
            bug.click(timeout=3000)
        pagina.wait_for_selector("#sheet.open", timeout=3000)
        assert pagina.inner_text("#resLine").startswith(f"{len(bugs)} of {len(bugs)} bugs")
        pagina.click("#close")


def test_el_boton_de_idioma_cambia_y_recuerda_el_idioma(pagina):
    assert pagina.inner_text("#go") == "Empezar"
    pagina.click("#langBtn")
    assert pagina.inner_text("#go") == "Start"
    pagina.reload()
    assert pagina.inner_text("#go") == "Start"
    pagina.click("#langBtn")
    assert pagina.inner_text("#go") == "Empezar"


def test_el_boton_de_idioma_se_bloquea_durante_un_reto(pagina):
    abrir_reto(pagina, "banco")
    assert pagina.is_disabled("#langBtn")
    for bug in pagina.query_selector_all("#screen [data-bug]"):
        bug.click()
    pagina.wait_for_selector("#sheet.open")
    assert pagina.is_enabled("#langBtn")
