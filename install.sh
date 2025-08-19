#!/bin/bash
# Script de instalación para Cockpit LXC Plugin

set -e

echo "Instalando Cockpit LXC Plugin..."

# Verificar si se ejecuta como root
if [[ $EUID -ne 0 ]]; then
   echo "Este script debe ejecutarse como root" 
   exit 1
fi

# Verificar que Cockpit esté instalado
if ! command -v cockpit-bridge &> /dev/null; then
    echo "Cockpit no está instalado. Por favor instale Cockpit primero."
    exit 1
fi

# Verificar que LXC esté instalado
if ! command -v lxc-ls &> /dev/null; then
    echo "LXC no está instalado. Por favor instale LXC primero."
    exit 1
fi

# Directorio de instalación
INSTALL_DIR="/usr/share/cockpit/lxc-manager"

# Crear directorio
mkdir -p "$INSTALL_DIR"

# Copiar archivos
cp -r src/* "$INSTALL_DIR/"
cp -r lib "$INSTALL_DIR/"
cp manifest.json "$INSTALL_DIR/"

# Establecer permisos
chmod +x "$INSTALL_DIR/lib/lxc-manager.py"

# Reiniciar Cockpit
systemctl restart cockpit.socket

echo "Plugin instalado exitosamente!"
echo "Accede a Cockpit en https://localhost:9090 y busca 'LXC Containers' en el menú."