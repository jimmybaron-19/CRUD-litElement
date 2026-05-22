import { LitElement, html }
from 'https://cdn.jsdelivr.net/npm/lit@2.7.5/+esm';

class FilaUsuario extends LitElement {
    static get properties() {
        return{
            idUsuarioActivo:{type:String},         
            usuario:{type:Object},
            activaUsuario:{type:Function},
        }
    }
    constructor(){
        super();
        this.usuario={};
        this.idUsuarioActivo="";
        this.activaUsuario=()=>console.log("Usuario ID",this.usuario.id);
    }
    createRenderRoot(){
        return this;
    }
render(){
    const usuario = this.usuario;
    return html`
        <td>${usuario.id}</td>
        <td>${usuario.nombre}</td>
        <td>${usuario.email}</td>
        <td>${usuario.celular}</td>
        <td>${usuario.ciudad}</td>
        <td>
            <button
                class="btn btn-primary"
                @click=${()=>
                    this.activaUsuario(usuario.id)
                }
            >
                Editar
            </button>
        </td>
    `;
}
    }
customElements.define('fila-usuario', FilaUsuario);