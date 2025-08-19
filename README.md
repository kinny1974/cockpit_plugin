# Cockpit LXC Plugin

Plugin para Cockpit que permite gestionar contenedores LXC desde la interfaz web.

## Características

- ✅ Listar todos los contenedores LXC
- ✅ Ver estado de cada contenedor (activo/detenido)
- ✅ Ver IP asignada a cada contenedor
- ✅ Iniciar/Detener contenedores
- ✅ Eliminar contenedores
- ✅ Interfaz responsive y moderna

## Requisitos

- Cockpit >= 201
- Python 3.x
- LXC instalado y configurado
- Comandos LXC disponibles: `lxc-ls`, `lxc-info`, `lxc-start`, `lxc-stop`, `lxc-destroy`

## Instalación

### Método 1: Instalación manual

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/cockpit-lxc-plugin.git
cd cockpit-lxc-plugin
```

2. Copiar los archivos al directorio de Cockpit:
```bash
sudo cp -r src /usr/share/cockpit/lxc-manager
sudo cp -r lib /usr/share/cockpit/lxc-manager
sudo cp manifest.json /usr/share/cockpit/lxc-manager/
```

3. Establecer permisos:
```bash
sudo chmod +x /usr/share/cockpit/lxc-manager/lib/lxc-manager.py
```

4. Reiniciar Cockpit:
```bash
sudo systemctl restart cockpit
```

### Método 2: Instalación desde GitHub

1. Descargar el release más reciente:
```bash
wget https://github.com/tu-usuario/cockpit-lxc-plugin/releases/latest/download/cockpit-lxc-plugin.tar.gz
```

2. Extraer e instalar:
```bash
tar -xzf cockpit-lxc-plugin.tar.gz
cd cockpit-lxc-plugin
sudo ./install.sh
```

## Uso

1. Abrir Cockpit en el navegador: `https://localhost:9090`
2. Navegar a "LXC Containers" en el menú lateral
3. Ver la lista de contenedores disponibles
4. Usar los botones de acción para gestionar cada contenedor

## Desarrollo

### Estructura del proyecto

```
cockpit-lxc-plugin/
├── manifest.json          # Configuración del plugin
├── src/
│   ├── index.html        # Interfaz principal
│   ├── index.js          # Lógica del frontend
│   └── styles/
│       └── lxc-plugin.css # Estilos
├── lib/
│   └── lxc-manager.py    # Backend Python
├── README.md
└── LICENSE
```

### Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## Solución de problemas

### El plugin no aparece en Cockpit

1. Verificar que Cockpit esté instalado:
```bash
sudo systemctl status cockpit
```

2. Verificar permisos:
```bash
ls -la /usr/share/cockpit/lxc-manager/
```

3. Verificar logs de Cockpit:
```bash
sudo journalctl -u cockpit -f
```

### Error al listar contenedores

1. Verificar que LXC esté instalado:
```bash
which lxc-ls
which lxc-info
```

2. Verificar permisos del usuario cockpit:
```bash
sudo usermod -a -G lxc cockpit
```

## Licencia

Este proyecto está bajo la licencia MIT. Ver archivo LICENSE para más detalles.

## Soporte

Para reportar problemas o solicitar funciones, usar GitHub Issues:
https://github.com/tu-usuario/cockpit-lxc-plugin/issues