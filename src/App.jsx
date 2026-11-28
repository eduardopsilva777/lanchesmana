import { useState } from "react";
import logoMark from "./assets/logo-mana.png";

const menu = [
  {
    category: "Hambúrgueres",
    items: [
      { name: "X-Burguer", price: "16,00" },
      { name: "X-Salada", price: "17,00" },
      { name: "X-Bacon", price: "19,50" },
      { name: "X-Calabresa", price: "19,50" },
      { name: "X-Tudo", price: "25,00" },
      { name: "X-Prensado", price: "29,50" },
    ],
  },
  {
    category: "Frango",
    items: [
      { name: "X-Frango", price: "20,00" },
      { name: "X-Salada Frango", price: "21,00" },
      { name: "X-Bacon Frango", price: "23,00" },
      { name: "X-Prensado Frango", price: "33,50" },
    ],
  },
  {
    category: "Porções",
    items: [
      { name: "Batata pequena", price: "16,00" },
      { name: "Batata média", price: "21,00" },
      { name: "Batata com cheddar e bacon", price: "29,50" },
    ],
  },
  {
    category: "Bebidas",
    items: [
      { name: "Refrigerante lata", price: "6,00" },
      { name: "Água mineral", price: "3,00" },
      { name: "Coca-Cola 1 litro", price: "10,00" },
      { name: "Suco natural (copo)", price: "9,00", from: true },
    ],
  },
];

const highlights = [
  { name: "X-Burguer", category: "O clássico", price: "16,00" },
  { name: "X-Bacon", category: "Pra quem vem com fome", price: "19,50" },
  { name: "Batata com cheddar e bacon", category: "Pra dividir (ou não)", price: "29,50" },
];

function Header({ active }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="./index.html" aria-label="Lanches Maná — início">
          <span className="brand-mark">
            <img src={logoMark} alt="" />
          </span>
          <span className="brand-copy">
            <strong>Lanches Maná</strong>
            <small>Feito com capricho</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="./index.html" aria-current={active === "home" ? "page" : undefined}>
            Início
          </a>
          <a href="./catalogo.html" aria-current={active === "catalog" ? "page" : undefined}>
            Cardápio
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="./index.html">Lanches Maná</a>
        <span>Um lanche bom muda o dia.</span>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Header active="home" />
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow">Hambúrgueres · Porções · Bebidas</p>
            <h1>Bateu a fome?<br /><span>Vai de Maná.</span></h1>
            <p className="hero-description">
              Lanche caprichado, do jeito que tem que ser. Escolhe o seu e aproveita.
            </p>
            <a className="button button-dark" href="./catalogo.html">
              Ver cardápio <span aria-hidden="true">→</span>
            </a>
            <p className="hero-note">Feito na hora, sem complicação.</p>
          </div>
          <div className="hero-art" aria-label="Desenho da marca Lanches Maná">
            <span className="hero-sun" />
            <div className="hero-logo">
              <img src={logoMark} alt="" />
            </div>
            <span className="hero-caption">Lanches Maná</span>
            <span className="hero-spark" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="favorites">
          <div className="page-width">
            <div className="section-heading">
              <p className="eyebrow">Pra começar</p>
              <h2>Os clássicos da casa</h2>
            </div>
            <div className="highlight-grid">
              {highlights.map((item, index) => (
                <article className="highlight-card" key={item.name}>
                  <span className="highlight-number">0{index + 1}</span>
                  <p>{item.category}</p>
                  <h3>{item.name}</h3>
                  <span className="highlight-price">R$ {item.price}</span>
                </article>
              ))}
            </div>
            <a className="text-link" href="./catalogo.html">
              Ver todos os itens <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="closing page-width">
          <div>
            <p className="eyebrow">Lanches Maná</p>
            <h2>Escolheu? Então bora.</h2>
          </div>
          <a className="button button-light" href="./catalogo.html">
            Abrir cardápio <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Catalog() {
  const [selected, setSelected] = useState("Todos");
  const categories = ["Todos", ...menu.map((group) => group.category)];
  const visibleMenu = selected === "Todos"
    ? menu
    : menu.filter((group) => group.category === selected);

  return (
    <>
      <Header active="catalog" />
      <main className="catalog-page page-width">
        <div className="catalog-heading">
          <p className="eyebrow">Lanches Maná</p>
          <h1>Cardápio</h1>
          <p>Escolhe o que deu vontade. O resto a gente resolve.</p>
        </div>

        <div className="category-filters" aria-label="Filtrar por categoria">
          {categories.map((category) => (
            <button
              className={selected === category ? "filter-button selected" : "filter-button"}
              type="button"
              key={category}
              onClick={() => setSelected(category)}
              aria-pressed={selected === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-groups">
          {visibleMenu.map((group) => (
            <section className="menu-group" key={group.category}>
              <h2>{group.category}</h2>
              <div className="menu-items">
                {group.items.map((item) => (
                  <article className="menu-item" key={item.name}>
                    <h3>{item.name}</h3>
                    <span>{item.from ? `A partir de R$ ${item.price}` : `R$ ${item.price}`}</span>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <a className="full-menu-link" href="./cardapio.jpeg" target="_blank" rel="noreferrer">
          Ver cardápio completo <span aria-hidden="true">↗</span>
        </a>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const isCatalog = window.location.pathname.toLowerCase().endsWith("catalogo.html");
  return isCatalog ? <Catalog /> : <Home />;
}
