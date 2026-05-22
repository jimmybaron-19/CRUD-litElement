import { LitElement, html }
from 'https://cdn.jsdelivr.net/npm/lit@2.7.5/+esm';


import './fila-usuarios.js';
import './formulario-usuarios.js';

class TablaUsuarios extends LitElement {
    static get properties() {
        return{
            usuarios:{type:Array},
            editarId:{type:String},
            usuarioEditando:{type:Object}
    }}
    constructor(){
        super();
        this.editarId="";
        this.usuarios=[];
        this.usuarioEditando=null;
        const urlUsuarios ='http://127.0.0.1:5500/api/usuarios.json';
        fetch(urlUsuarios)
        .then(response=>response.json())
        .then((usuariosTraidosDelApi)=>this.usuarios=usuariosTraidosDelApi)
    }
    //funcion para editar el usuario
    setEditarId(id){
        this.editarId=id;
        this.usuarioEditando = this.usuarios.find(
            usuario => usuario.id === id
        );
    }
    _handleGuardarUsuario(usuario){
        // si no tiene id -> crear nuevo usuario
        if (usuario.id === undefined || usuario.id === null) {
            const max = this.usuarios.reduce((m,u) => Math.max(m, Number(u.id) || 0), 0);
            const newId = max + 1;
            const nuevo = Object.assign({}, usuario, { id: newId });
            this.usuarios = [...this.usuarios, nuevo];
        } else {
            this.actualizarUsuario(usuario);
        }

        // cerrar formulario
        this.usuarioEditando = null;
        this.editarId = "";
    }
    actualizarUsuario(usuarioActualizado){
    this.usuarios = this.usuarios.map(usuario => usuario.id === usuarioActualizado.id ? usuarioActualizado: usuario
    );
    this.usuarioEditando = null
    this.editarId = "";
}
    createRenderRoot(){
        return this;
    }
    render() {
        return html`
        <div class="container" style="width:80%">
            <div class="d-flex justify-content-between align-items-center my-3">
                <h3 class="m-0">Usuarios</h3>
                <button class="btn btn-success" @click=${()=>{ this.usuarioEditando = {}; this.editarId = ""; }}>
                    Agregar Usuario
                </button>
            </div>
        </div>
        <table class="table table-striped table-bordered table-hover mx-auto w-75">
            <thead>
                <tr>
                    <th>id</th>
                    <th>nombre</th>
                    <th>correo</th>
                    <th>celular</th>
                    <th>ciudad</th>
                    <th>action ${this.editarId}</th>
                </tr>
            </thead>
            <tbody >
            ${this.usuarios.map(
                (usuario)=>html`
            <fila-usuario .usuario=${usuario} .idUsuarioActivo=${this.editarId}
                    .activaUsuario=${(id)=>this.setEditarId(id)}
                    style="Display:table-row"></fila-usuario>
                    `
                )}
            </tbody>
        </table>
        ${this.usuarioEditando
            ? html`
                <div class="container" style="width:80%">
                    <formulario-usuario
                        .usuario=${this.usuarioEditando}
                        .guardarUsuario=${(usuario)=> this._handleGuardarUsuario(usuario)}
                        .cancelar=${()=>{ this.usuarioEditando = null; this.editarId = ""; }}
                    ></formulario-usuario>
                </div>
            `
            : ""
        }
        `;
    }
}
customElements.define('tabla-usuarios', TablaUsuarios);