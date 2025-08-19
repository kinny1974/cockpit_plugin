#!/usr/bin/env python3
"""
LXC Manager para Cockpit Plugin
Gestión de contenedores LXC desde la interfaz web de Cockpit
"""

import json
import subprocess
import sys
import os
from datetime import datetime

class LXCManager:
    def __init__(self):
        self.containers = []
        
    def run_command(self, cmd):
        """Ejecuta un comando y retorna la salida"""
        try:
            result = subprocess.run(cmd, capture_output=True, text=True, check=True)
            return result.stdout.strip()
        except subprocess.CalledProcessError as e:
            raise Exception(f"Error ejecutando comando: {e.stderr}")

    def list_containers(self):
        """Lista todos los contenedores LXC"""
        try:
            # Intentar con lxc-ls primero
            output = self.run_command(['lxc-ls'])
            containers = []
            
            names = output.split()
            for name in names:
                if name.strip():
                    info = self.get_container_info(name.strip())
                    if info:
                        containers.append(info)
            
            return containers
            
        except Exception as e:
            return []

    def get_container_info(self, name):
        """Obtiene información detallada de un contenedor"""
        try:
            output = self.run_command(['lxc-info', '-n', name])
            info = {'name': name, 'status': 'stopped', 'ip': None, 'created': None}
            
            for line in output.split('\n'):
                line = line.strip()
                if line.startswith('State:'):
                    info['status'] = line.split('State:')[1].strip()
                elif line.startswith('IP:'):
                    ip = line.split('IP:')[1].strip()
                    if ip and ip != '-':
                        info['ip'] = ip
            
            info['created'] = self.get_container_creation_date(name)
            return info
            
        except Exception:
            return None

    def get_container_creation_date(self, name):
        """Obtiene la fecha de creación del contenedor"""
        try:
            config_path = f"/var/lib/lxc/{name}/config"
            if os.path.exists(config_path):
                stat = os.stat(config_path)
                return datetime.fromtimestamp(stat.st_ctime).strftime('%Y-%m-%d %H:%M:%S')
        except Exception:
            pass
        return "Desconocida"

    def start_container(self, name):
        """Inicia un contenedor"""
        try:
            self.run_command(['lxc-start', '-n', name])
            return {'success': True, 'message': f'Contenedor {name} iniciado'}
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def stop_container(self, name):
        """Detiene un contenedor"""
        try:
            self.run_command(['lxc-stop', '-n', name])
            return {'success': True, 'message': f'Contenedor {name} detenido'}
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def delete_container(self, name):
        """Elimina un contenedor"""
        try:
            # Primero detener si está corriendo
            try:
                self.run_command(['lxc-stop', '-n', name])
            except:
                pass
            
            self.run_command(['lxc-destroy', '-n', name])
            return {'success': True, 'message': f'Contenedor {name} eliminado'}
        except Exception as e:
            return {'success': False, 'message': str(e)}

def main():
    """Función principal para CLI"""
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'Comando requerido'}))
        sys.exit(1)

    command = sys.argv[1]
    manager = LXCManager()

    try:
        if command == 'list':
            containers = manager.list_containers()
            print(json.dumps(containers))
        
        elif command == 'start' and len(sys.argv) > 2:
            name = sys.argv[2]
            result = manager.start_container(name)
            print(json.dumps(result))
        
        elif command == 'stop' and len(sys.argv) > 2:
            name = sys.argv[2]
            result = manager.stop_container(name)
            print(json.dumps(result))
        
        elif command == 'delete' and len(sys.argv) > 2:
            name = sys.argv[2]
            result = manager.delete_container(name)
            print(json.dumps(result))
        
        else:
            print(json.dumps({'error': 'Comando no valido'}))
    
    except Exception as e:
        print(json.dumps({'error': str(e)}))

if __name__ == '__main__':
    main()