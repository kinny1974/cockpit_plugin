/* LXC Container Manager Plugin for Cockpit */

(function() {
    "use strict";

    const _ = cockpit.gettext;
    const $ = cockpit.$;

    class LXCManager {
        constructor() {
            this.containers = [];
            this.init();
        }

        init() {
            this.bindEvents();
            this.loadContainers();
        }

        bindEvents() {
            $('#refresh-btn').on('click', () => this.loadContainers());
            $('#create-btn').on('click', () => this.showCreateDialog());
        }

        loadContainers() {
            $('#loading').show();
            $('#error').hide();
            $('#container-list').hide();

            const proc = cockpit.spawn(["python3", "/usr/share/cockpit/lxc-manager/lib/lxc-manager.py", "list"], {
                err: "message"
            });

            proc.done((data) => {
                try {
                    this.containers = JSON.parse(data);
                    this.renderContainers();
                    $('#loading').hide();
                    $('#container-list').show();
                } catch (e) {
                    this.showError("Error al procesar datos: " + e.message);
                }
            });

            proc.fail((error) => {
                this.showError("Error al cargar contenedores: " + error.message);
            });
        }

        renderContainers() {
            const grid = $('#containers-grid');
            grid.empty();

            if (this.containers.length === 0) {
                grid.append('<div class="empty-state">No hay contenedores LXC configurados</div>');
                return;
            }

            this.containers.forEach(container => {
                const card = this.createContainerCard(container);
                grid.append(card);
            });
        }

        createContainerCard(container) {
            const statusClass = container.status === 'running' ? 'status-running' : 'status-stopped';
            const statusText = container.status === 'running' ? 'Activo' : 'Detenido';

            return `
                <div class="container-card">
                    <div class="container-header">
                        <h3>${container.name}</h3>
                        <span class="status-badge ${statusClass}">${statusText}</span>
                    </div>
                    <div class="container-info">
                        <p><strong>IP:</strong> ${container.ip || 'N/A'}</p>
                        <p><strong>Estado:</strong> ${container.status}</p>
                        <p><strong>Creado:</strong> ${container.created}</p>
                    </div>
                    <div class="container-actions">
                        ${this.getActionButtons(container)}
                    </div>
                </div>
            `;
        }

        getActionButtons(container) {
            const actions = [];
            
            if (container.status === 'running') {
                actions.push(`<button class="btn btn-warning" onclick="lxcManager.stopContainer('${container.name}')">Detener</button>`);
                actions.push(`<button class="btn btn-info" onclick="lxcManager.consoleContainer('${container.name}')">Consola</button>`);
            } else {
                actions.push(`<button class="btn btn-success" onclick="lxcManager.startContainer('${container.name}')">Iniciar</button>`);
            }
            
            actions.push(`<button class="btn btn-danger" onclick="lxcManager.deleteContainer('${container.name}')">Eliminar</button>`);
            
            return actions.join(' ');
        }

        startContainer(name) {
            this.executeAction('start', name);
        }

        stopContainer(name) {
            this.executeAction('stop', name);
        }

        deleteContainer(name) {
            if (confirm(`¿Está seguro de eliminar el contenedor ${name}?`)) {
                this.executeAction('delete', name);
            }
        }

        consoleContainer(name) {
            window.open(`/cockpit/@localhost/system/terminal.html#/`, '_blank');
        }

        executeAction(action, name) {
            $('#loading').show();
            
            const proc = cockpit.spawn(["python3", "/usr/share/cockpit/lxc-manager/lib/lxc-manager.py", action, name], {
                err: "message"
            });

            proc.done(() => {
                this.loadContainers();
            });

            proc.fail((error) => {
                this.showError(`Error al ${action} contenedor: ${error.message}`);
            });
        }

        showCreateDialog() {
            alert('Función de creación de contenedores - Implementación futura');
        }

        showError(message) {
            $('#loading').hide();
            $('#error').text(message).show();
        }
    }

    // Inicializar el plugin cuando el DOM esté listo
    $(document).ready(() => {
        window.lxcManager = new LXCManager();
    });

})();