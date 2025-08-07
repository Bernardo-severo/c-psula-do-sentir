if (!localStorage.getItem('users')) {
  const defaultUsers = [
    { username: "cuidador", password: "123", role: "admin" },
    { username: "joao", password: "abc", role: "user" },
    { username: "maria", password: "xyz", role: "user" }
  ];
  localStorage.setItem("users", JSON.stringify(defaultUsers));
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function login() {
  const inputUser = document.getElementById("username").value.toLowerCase();
  const inputPass = document.getElementById("password").value;
  const users = getUsers();

  const user = users.find(u => u.username === inputUser && u.password === inputPass);

  if (user) {
    sessionStorage.setItem("loggedUser", JSON.stringify(user));

    if (user.role === "admin") {
      window.location.href = "enfer.html";
    } else {
      window.location.href = "capsula.html";
    }
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

function addUser() {
  const newUser = document.getElementById("newUser").value.toLowerCase();
  const newPass = document.getElementById("newPass").value;

  if (!newUser || !newPass) {
    alert("Preencha todos os campos.");
    return;
  }

  let users = getUsers();

  if (users.find(u => u.username === newUser)) {
    alert("Usuário já existe.");
    return;
  }

  users.push({ username: newUser, password: newPass, role: "user" });
  saveUsers(users);
  alert("Usuário cadastrado com sucesso!");
  document.getElementById("newUser").value = "";
  document.getElementById("newPass").value = "";
}

function logout() {
  sessionStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}

function listarUsuarios() {
  const users = getUsers();
  const tabela = document.getElementById("usuariosTable");

  if (!tabela) return;

  tabela.innerHTML = "";

  users.forEach(user => {
    const row = document.createElement("tr");
    const tdNome = document.createElement("td");
    tdNome.innerText = user.username;

    row.appendChild(tdNome);
    tabela.appendChild(row);
  });
}

function addHypl() {
  const link = document.getElementById("linkDrive").value;
  const linkBox = document.getElementById("linkBox");

  // Validação básica
  if (!link.startsWith("http")) {
    alert("Digite um link válido (começando com http...)");
    return;
  }

  // Criar o elemento <a>
  const linkElemento = document.createElement("a");
  linkElemento.setAttribute("href", link);
  linkElemento.setAttribute("target", "_blank"); // abre em nova aba

  // Criar a <img> dentro do <a>
  const imagem = document.createElement("img");
  imagem.setAttribute("src", "imgpcs/ENTRAR.png");
  imagem.classList.add("imgGaleria"); // se você tiver CSS para isso

  // Montar
  linkElemento.appendChild(imagem);
  linkBox.appendChild(linkElemento);
}