class CardNews extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.appendChild(this.build());
        shadow.appendChild(this.style());
    }

    build() {
        const componentRoot = document.createElement('div');
        componentRoot.setAttribute('class', 'card');
        const cardLeft = document.createElement('div');
        cardLeft.setAttribute('class', 'card_left');

        const autor = document.createElement('span');
        autor.textContent = "By " + (this.getAttribute('autor') || "Anonymous");

        const linkTitle = document.createElement('a');
        linkTitle.textContent = this.getAttribute('title') || "Default Title";
        linkTitle.href = this.getAttribute('link-url');

        const newsContent = document.createElement('p');
        newsContent.textContent = this.getAttribute('content') || "Default Content";

        cardLeft.appendChild(autor);
        cardLeft.appendChild(linkTitle);
        cardLeft.appendChild(newsContent);

        const cardRight = document.createElement('div');
        cardRight.setAttribute('class', 'card_right');
        const newImage = document.createElement('img');
        newImage.src = this.getAttribute('imagem');

        cardRight.appendChild(newImage);
        componentRoot.appendChild(cardLeft);
        componentRoot.appendChild(cardRight);
        return componentRoot;

    }

    style() {
        const style = document.createElement("style");
        style.textContent = `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI';
}

.card {
    width: 720px;
    border: 1px solid #aaa9a9;
    display: flex;
    flex-direction: row;
}

.card_left, .card_right {
  border: 1px solid #8c0fe6;
}

.card_right > img {
    width: 300px;
    height: 300px;
}

.card_left {
  display:flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 10px;
}

.card_left > span {
 font-weight: 400;
}

.card_left > h1 {
  margin-top: 15px;
  font-size: 25px;
}

.card_left > p {
    color: gray;
}`;
        return style;
    }
}

customElements.define('card-news', CardNews);
