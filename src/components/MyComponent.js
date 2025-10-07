class MyComponent extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({ mode: "open" });
        shadow.appendChild(this.build());
        shadow.appendChild(this.styles());
    }

    build() {
        const componentRoot = document.createElement("nav");
        componentRoot.setAttribute("class", "navbar");
        const navBarDiv = document.createElement("div");
        navBarDiv.setAttribute("class", "navbar-logo");
        componentRoot.appendChild(navBarDiv);
        const imgLogo = document.createElement("img");
        imgLogo.setAttribute("class", "logo");
        imgLogo.src = `https://static.twitchcdn.net/assets/favicon-32-e29e246c157142c94346.png`;
        navBarDiv.appendChild(imgLogo);

        const navBarMenu = document.createElement("ul");
        navBarMenu.setAttribute("class", "navbar-menu");
        componentRoot.appendChild(navBarMenu);

        const menuItems = ["Home", "Browse", "Esports", "Music", "Library"];

        menuItems.forEach((itemText) => {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#";
            a.textContent = itemText;
            li.appendChild(a);
            navBarMenu.appendChild(li);
        });

        const navBarUser = document.createElement("div");
        navBarUser.setAttribute("class", "navbar-user");

        const loginLink = document.createElement("a");
        loginLink.href = "#";
        loginLink.className = "navbar-login";
        loginLink.textContent = "Log In";

        const signupLink = document.createElement("a");
        signupLink.href = "#";
        signupLink.className = "navbar-signup";
        signupLink.textContent = "Sign Up";

        navBarUser.appendChild(loginLink);
        navBarUser.appendChild(signupLink);
        componentRoot.appendChild(navBarUser);

        return componentRoot;
    }

    styles() {
        const style = document.createElement("style");
        style.textContent = `
        .navbar {
    display: flex;
    align-items: center;
    background-color: #18181b;
    padding: 10px 20px;
    color: #fff;
}

.logo img {
    height: 40px;
}

.navbar-menu {
    list-style: none;
    display: flex;
    margin: 0;
    padding: 0;
    flex: 1;
}

.navbar-menu li {
    margin: 0 15px;
}

.navbar-menu a {
    color: #fff;
    text-decoration: none;
    padding: 10px 0;
    transition: color 0.2s;
}

.navbar-menu a:hover {
    color: #9147ff;
}

.navbar-user {
    display: flex;
    gap: 10px;
}

.navbar-login,
.navbar-signup {
    color: #fff;
    text-decoration: none;
    padding: 8px 16px;
    background: #9147ff;
    border-radius: 4px;
    transition: background 0.2s;
}

.navbar-login:hover,
.navbar-signup:hover {
    background: #772ce8;
}
        
        `;

        return style;
    }
}

customElements.define("my-component", MyComponent);
