const cliente = {
  nome: 'Mariana', 
  idade: 35,
  genero: 'Feminino'
};

cliente.estado = 'Pernambuco';
cliente.alerta = function() {
  console.log(`A cliente ${this.nome} é do estado de ${this.estado}`);
}

cliente.alerta();
