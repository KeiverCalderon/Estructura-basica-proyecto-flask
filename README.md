# Estructura básica de proyecto Flask

Plantilla para un proyecto Flask

## Descripción

Este repositorio contiene una plantilla básica para empezar un proyecto con Flask. Pensada para ser clara y fácil de ejecutar en Windows (PowerShell).

## Requisitos

- Python (3.8+ recomendado)
- `pip` (gestor de paquetes de Python)
- Opcional: crear un entorno virtual para aislar dependencias

## Instalación (PowerShell)

1. Abrir PowerShell y situarse en la carpeta del proyecto:

```powershell
cd "c:\Users\LENOVO\Desktop\Estructura-basica-proyecto-flask"
```

2. Crear y activar un entorno virtual:

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

Si PowerShell bloquea la ejecución de scripts, ejecuta (una sola vez):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
```

3. Instalar dependencias:

```powershell
pip install -r requirements.txt
```

## Ejecución

Forma recomendada (comando directo):

```powershell
flask --app app.py --debug run
```

Equivalente configurando variables de entorno (PowerShell):

```powershell
$env:FLASK_APP = 'app.py'; $env:FLASK_ENV = 'development'; flask run
```

Para ejecutar en una interfaz accesible desde la red (host y puerto):

```powershell
flask --app app.py --debug run --host=0.0.0.0 --port=5000
```

Notas:
- `--debug` activa el modo de depuración (recarga automática y excepciones interactivas). No usar en producción.

## Estructura del proyecto

```
app.py
README.md
requirements.txt
static/
	css/
		style.css
	js/
		main.js
templates/
	index.html
```

- `app.py`: fichero principal donde se crea la app Flask.
- `templates/`: plantillas HTML (renderizadas por Flask).
- `static/`: archivos estáticos (CSS, JS, imágenes).

## Notas rápidas

- Si cambias la estructura o el nombre del archivo principal, ajusta el comando `--app` o la variable `FLASK_APP` en PowerShell.
- Para crear un paquete distribuible o preparar despliegue en producción, considera usar `gunicorn`/`uvicorn` y configurar un archivo `requirements.txt` con versiones fijas.


