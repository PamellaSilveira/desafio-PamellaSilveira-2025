class AbrigoAnimais {

  constructor(){
    //Array de objetos animaisNoAbrigo .
    this.animaisNoAbrigo=[
      {nome:"Rex", tipo:"cão", brinquedos: ["RATO", "BOLA"], divideBrinquedos:true , ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Mimi", tipo:"gato", brinquedos: ["BOLA","LASER"], divideBrinquedos:false, ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Fofo", tipo:"gato", brinquedos: ["BOLA","RATO","LASER"], divideBrinquedos:false, ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Zero", tipo:"gato", brinquedos: ["RATO", "BOLA"], divideBrinquedos:false, ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Bola", tipo:"cão" , brinquedos: ["CAIXA","NOVELO"], divideBrinquedos:true, ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Bebe", tipo:"cão", brinquedos: ["LASER", "RATO","BOLA"], divideBrinquedos:true , ordemBrinquedos:true, animalCompanhia:false},
      {nome:"Loco", tipo:"jabuti" , brinquedos: ["SKATE","RATO"], divideBrinquedos:true, ordemBrinquedos:false, animalCompanhia:true},
    ];
  };


//podeAdotar verifica se pessoa1 e pessoa2 podem adotar os animais recebido.
  #podeAdotar(pessoa, animal){
    if(pessoa.animaisAdotados.length >= 3 ){
      return false; //(pessoa.animaisAdotados.length >= 3 ) verifica se pessoa1 e pessoa2 adotaram mais de três animais.
    }
     
     else if (animal.animalCompanhia && pessoa.animaisAdotados.length < 1) {
      return false; // verifica quantos animais foram adotados pela pessoa e se o animais adotado terá companhia
      //<1 não terá nenhuma companhia e se animais que precisam desse requesito não serão adotados.
    } 
    const brinquedosPessoa = pessoa.listaBrinquedos;//levantando os brinquedos que a pessoa possui
    let posicaoAnterior = -1; //índice de brinquedos para validar a ordem, caso necessário
    for(const brinquedoNecessario of animal.brinquedos){//percorre o loop de todos os brinquedos que o animal precisa ter.
      const posicaoBrinquedo = brinquedosPessoa.indexOf(brinquedoNecessario);//verificação se o brinquedo está na lista 
      //da pessoa.
      const brinquedoNaOrdem = posicaoBrinquedo > posicaoAnterior;//verifica se o brinqquedo atual aparece depois do anterior
      //na lista da pessoa.
      if(posicaoBrinquedo == -1){ //se o brinquedo necessário não estiver na lista da pessoa, a pessoa não pode adotar.
        return false;
      } else if (animal.ordemBrinquedos && !brinquedoNaOrdem){
        return false; //Se o animal exige ordem nos brinquedos 
        // e o brinquedo não está na ordem correta, retorna false.

      } else if(!animal.divideBrinquedos) {// Animal que não divem brinquedos.
        for(const animalAdotado of pessoa.animaisAdotados){//Percorre o loop verifica se todos os animais adotados pela pessoa.
          const brinquedoJaUsado = animalAdotado.brinquedos.some(brinquedoAnimalAdotado => brinquedoAnimalAdotado == brinquedoNecessario);
        //Verifica se algum dos animais já adotados usa o mesmo brinquedo que o animal atual precisa.
          if(brinquedoJaUsado){
            return false; //Brinquedo já usado por outra animal e o animal não divide brinquedos 
            //=>retorno false .
          }
        }
      } else {
        for(const animalAdotado of pessoa.animaisAdotados){
          //Esse else cobre o caso em que o animal permite dividir brinquedos,
          //  mas ainda assim o código verifica se outros animais adotados não têm restrições.

          const brinquedoJaUsado = animalAdotado.brinquedos.some(brinquedoAnimalAdotado => brinquedoAnimalAdotado == brinquedoNecessario);
          //verifica se algum dos animais já adotados usa o brinquedo necessário. A função .some() 
          // retorna true se pelo menos um brinquedo do animal adotado for igual ao brinquedo necessário.
          if(!animalAdotado.divideBrinquedos && brinquedoJaUsado){
            return false;
            //Se o animal já adotado não permite dividir brinquedos e já está usando o brinquedo necessário, 
            // então a adoção do novo animal não pode acontecer. Retorna false.
          }
        }
      }
      posicaoAnterior = posicaoBrinquedo;    //Atualiza a variável posicaoAnterior com a posição atual do brinquedo. 
    // Isso é usado para garantir que os próximos brinquedos estejam em ordem (se exigido).
    }
    return true;
  }

    
  #validaAnimais(listaOrdemAnimais){ //valida animais =>verifica quais animais estão disponíveis no abrigo
    //verifica se cada um dos animais solicitados existe dentro da lista, se algum não existir retorna erro.
    for(const animalSolicitado of listaOrdemAnimais){//Inicia um loop para verificar cada animal solicitado.
      const animalExistenteNoAbrigo = this.animaisNoAbrigo.some(animalNoAbrigo => animalNoAbrigo.nome === animalSolicitado);
      //verificar se algum animal no abrigo tem o mesmo nome que o animal solicitado.
      //Se encontrar pelo menos um, animalExistenteNoAbrigo será true.
      if(!animalExistenteNoAbrigo){
        return {erro: 'Animal inválido'}
        //Se o animal não existe no abrigo, retorna um objeto com uma chave erro e a mensagem 'Animal inválido'.
      }
    }
    return {};
    //Se todos os animais solicitados existem no abrigo, retorna um objeto vazio.
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    //pessoa pode adotar quais animais, com base em seus brinquedos e na ordem dos animais desejados.
    const pessoa1 = {"listaBrinquedos": brinquedosPessoa1.split(","), animaisAdotados: []};
    const pessoa2 = {"listaBrinquedos": brinquedosPessoa2.split(","), animaisAdotados: []};
    const listaOrdemAnimais = ordemAnimais.split(",");
    const {erro} = this.#validaAnimais(listaOrdemAnimais);
    //Chama o método privado #validaAnimais para verificar se todos os animais da lista existem no abrigo.
    if(erro){
      return {erro};
      //Se houve erro na validação (animal inválido), a função interrompe aqui e retorna o erro.
    }
    const listaAdocao = [];
    //Inicializa um array vazio que vai guardar o resultado final: 
    // onde cada animal foi parar (pessoa 1, pessoa 2 ou abrigo).

    for(const nomeAnimalSolicitado of listaOrdemAnimais){ //Percorre cada nome de animal solicitado, na ordem definida.
      const animal = this.animaisNoAbrigo.find(
        animalNoAbrigo => animalNoAbrigo.nome == nomeAnimalSolicitado
        //Busca o objeto completo do animal no abrigo com base no nome.
      );
      const pessoa1PodeAdotar = this.#podeAdotar(pessoa1, animal);
      const pessoa2PodeAdotar = this.#podeAdotar(pessoa2, animal);
      //Chama o método privado #podeAdotar para verificar se cada 
      // pessoa atende aos requisitos para adotar esse animal.

      if(pessoa1PodeAdotar && pessoa2PodeAdotar){  //Se ambas as pessoas podem adotar, o animal fica no abrigo.
        listaAdocao.push(animal.nome + " - abrigo");
      } else if (pessoa1PodeAdotar){
        listaAdocao.push(animal.nome + " - pessoa 1");
        pessoa1.animaisAdotados.push(animal);  //Se só a pessoa 1 pode adotar, ela o adota e o animal é adicionado à sua lista.
      }else if(pessoa2PodeAdotar){
        listaAdocao.push(animal.nome + " - pessoa 2");
        pessoa2.animaisAdotados.push(animal); //Se só a pessoa 2 pode adotar, ela o adota.
      }else{
        listaAdocao.push(animal.nome + " - abrigo"); //Se nenhuma pode adotar, o animal permanece no abrigo.
      }
    }
    return {"lista": listaAdocao.sort()};//Retorna um objeto com a lista de adoções, ordenada alfabeticamente.
  }


}

export { AbrigoAnimais as AbrigoAnimais };//Exporta a classe AbrigoAnimais para ser usada em outros arquivos.
