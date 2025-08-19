# Guía de Instalación - Cockpit LXC Plugin

## 📋 Requisitos Previos

### Sistema Operativo
- **Ubuntu/Debian**: 18.04 o superior
- **CentOS/RHEL**: 7 o superior
- **Fedora**: 30 o superior
- **Arch Linux**: Actual

### Dependencias
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install cockpit lxc python3 python3-pip

# CentOS/RHEL
sudo yum install epel-release
sudo yum install cockpit lxc python3

# Fedora
sudo dnf install cockpit lxc python3
```

### Verificar instalación
```bash
# Verificar Cockpit
systemctl status cockpit

# Verificar LXC
which lxc-ls
which lxc-info
```

## 🚀 Instalación

### Opción 1: Instalación Automática (Recomendado)

1. **Descargar el plugin**
```bash
# Desde GitHub
wget https://github.com/tu-usuario/cockpit-lxc-plugin/releases/latest/download/cockpit-lxc-plugin.tar.gz

# Extraer
tar -xzf cockpit-lxc-plugin.tar.gz
cd cockpit-lxc-plugin
```

2. **Ejecutar instalación**
```bash
sudo ./install.sh
```

### Opción 2: Instalación Manual

1. **Clonar repositorio**
```bash
git clone https://github.com/tu-usuario/cockpit-lxc-plugin.git
cd cockpit-lxc-plugin
```

2. **Copiar archivos**
```bash
sudo mkdir -p /usr/share/cockpit/lxc-manager
sudo cp -r src/* /usr/share/cockpit/lxc-manager/
sudo cp -r lib /usr/share/cockpit/lxc-manager/
sudo cp manifest.json /usr/share/cockpit/lxc-manager/
```

3. **Establecer permisos**
```bash
sudo chmod +x /usr/share/cockpit/lxc-manager/lib/lxc-manager.py
```

4. **Reiniciar Cockpit**
```bash
sudo systemctl restart cockpit.socket
```

### Opción 3: Instalación desde GitHub (Directo)

```bash
# Descargar y instalar en un solo comando
curl -sSL https://raw.githubusercontent.com/tu-usuario/cockpit-lxc-plugin/main/install.sh | sudo bash
```

## 🔧 Configuración Post-Instalación

### 1. Verificar instalación
```bash
# Verificar que el plugin esté disponible
ls -la /usr/share/cockpit/lxc-manager/

# Verificar logs
sudo journalctl -u cockpit -f
```

### 2. Configurar permisos LXC
```bash
# Agregar usuario cockpit al grupo lxc
sudo usermod -a -G lxc cockpit

# Verificar grupos
groups cockpit
```

### 3. Reiniciar servicios
```bash
sudo systemctl restart cockpit.socket
sudo systemctl restart cockpit
```

## 🌐 Acceso al Plugin

1. **Abrir Cockpit**
   - URL: `https://localhost:9090`
   - O `https://[IP_SERVIDOR]:9090`

2. **Navegar al plugin**
   - Buscar "LXC Containers" en el menú lateral
   - O acceder directamente: `https://localhost:9090/lxc-manager`

## 🐛 Solución de Problemas

### Error: "Plugin no aparece"
```bash
# Verificar directorio
ls -la /usr/share/cockpit/lxc-manager/

# Verificar logs
sudo journalctl -u cockpit | grep lxc
```

### Error: "Permiso denegado"
```bash
# Verificar permisos
sudo chmod 755 /usr/share/cockpit/lxc-manager/lib/lxc-manager.py
sudo chown -R root:root /usr/share/cockpit/lxc-manager/
```

### Error: "LXC no encontrado"
```bash
# Instalar LXC
sudo apt install lxc lxc-templates lxc-utils

# Verificar comandos
which lxc-ls
which lxc-info
```

### Error: "Python no encontrado"
```bash
# Instalar Python 3
sudo apt install python3 python3-pip

# Verificar versión
python3 --version
```

## 🔄 Actualización

### Actualizar a nueva versión
```bash
# Descargar nueva versión
wget https://github.com/tu-usuario/cockpit-lxc-plugin/releases/latest/download/cockpit-lxc-plugin.tar.gz

# Respaldar configuración actual