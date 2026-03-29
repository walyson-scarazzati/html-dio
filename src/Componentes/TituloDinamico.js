class TituloDinamico extends HTMLElement {
    constructor() {
        super();
    const shadow = this.attachShadow({ mode: 'open' });

    //base do component
    const componentRoot = document.createElement('h1');
    componentRoot.textContent = this.getAttribute('titulo');

    //estilização do component
    const style = document.createElement('style');
    style.textContent = `
        h1 {
            color: red;
         }
        `;

    //enviar para o shadow
    shadow.appendChild(style);
    shadow.appendChild(componentRoot);
    }
}
customElements.define('titulo-dinamico', TituloDinamico);