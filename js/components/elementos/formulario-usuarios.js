import { LitElement, html }
from 'https://cdn.jsdelivr.net/npm/lit@2.7.5/+esm';

class FormularioUsuario extends LitElement {

    static get properties(){
        return{
            usuario:{type:Object},
            guardarUsuario:{type:Function},
            cancelar:{type:Function}
        };
    }
    constructor(){
        super();
        this.usuario={};
        this.guardarUsuario=()=>{};
        this.cancelar=()=>{};
    }
    createRenderRoot(){
        return this;
    }
    guardar(event){
        event.preventDefault();
        const form = event.target;
        const usuarioActualizado = {
            id:this.usuario.id,
            nombre:form.nombre.value,
            email:form.email.value,
            celular:form.celular.value,
            ciudad:form.ciudad.value
        };
        this.guardarUsuario(usuarioActualizado);
    }

    render(){
        return html`
        <form
            class="border rounded p-4 shadow-sm bg-white"
            @submit=${this.guardar}
        >
            ${this.usuario && this.usuario.id ? html`
                <h4 class="mb-4 text-success">Editar Usuario</h4>
            ` : html`
                <h4 class="mb-4 text-success">Agregar Usuario</h4>
            `}
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                        Nombre
                    </label>
                    <input
                        type="text"
                        name="nombre"
                        class="form-control"
                        .value=${this.usuario.nombre || ""}
                        required
                    />
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                        Correo
                    </label>
                    <input
                        type="email"
                        name="email"
                        class="form-control"
                        .value=${this.usuario.email || ""}
                        required
                    />
                </div>
            </div>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                        Celular
                    </label>
                    <input
                        type="text"
                        name="celular"
                        class="form-control"
                        .value=${this.usuario.celular || ""}
                        required
                    />
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                        Ciudad
                    </label>
                    <input
                        type="text"
                        name="ciudad"
                        class="form-control"
                        .value=${this.usuario.ciudad || ""}
                        required
                    />
                </div>
            </div>
            <div class="d-flex gap-2 mt-3">
                <button
                    type="submit"
                    class="btn btn-success"
                >
                    ${this.usuario && this.usuario.id ? 'Actualizar' : 'Guardar'}
                </button>
                <button
                    type="button"
                    class="btn btn-outline-warning"
                    @click=${this.cancelar}
                >Cancelar
                </button>
            </div>
        </form>
        `;
    }
}

customElements.define(
    'formulario-usuario',
    FormularioUsuario
);