class Contato {
  constructor(nome, sobrenome, email, cpf, telefone, contato) {
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.email = email;
    this.cpf = cpf;
    this.telefone = telefone;
    this.contato = contato;
  }
}

function Post(form) {
  
  event.preventDefault();
  const nome = form.elements.namedItem("nome").value;
  const sobrenome = form.elements.namedItem("sobrenome").value;
  const email = form.elements.namedItem("email").value;
  const cpf = form.elements.namedItem("cpf").value;
  const telefone = form.elements.namedItem("telefone").value;
  const contato = form.elements.namedItem("contato").value;  
  const dados = new Contato(nome, sobrenome, email, cpf, telefone, contato);
 
  console.log("Dados do formulário:");
  console.log(dados);
  
  
  alert(`Obrigado sr(a) ${nome}, os seus dados foram encaminhados com sucesso.`); 
  
}