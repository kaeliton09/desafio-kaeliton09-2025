class AbrigoAnimais {
  constructor(){
    this.listaDeAnimais = new Map();
    //adicionando animais no abrigo
    this.adicionarAnimal("Rex", "cão", ["RATO", "BOLA"]);
    this.adicionarAnimal("Mimi", "gato", ["BOLA", "LASER"]);
    this.adicionarAnimal("Fofo", "gato", ["BOLA", "RATO", "LASER"]);
    this.adicionarAnimal("Zero", "gato", ["RATO", "BOLA"]);
    this.adicionarAnimal("Bola", "cão", ["CAIXA", "NOVELO"]);
    this.adicionarAnimal("Bebe", "cão", ["LASER", "RATO", "BOLA"]);
    this.adicionarAnimal("Loco", "jabuti", ["SKATE", "RATO"]);

    this.brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];
  }

  adicionarAnimal(nome, especie, listaDeBrinquedos){
    this.listaDeAnimais.set(nome, {especie, listaDeBrinquedos});
  }

  podeAdotar(brinquedosAnimais, brinquedosPessoa){
    return brinquedosAnimais.every((brinquedo, indice) => brinquedo === brinquedosPessoa[indice]);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    //armazenando os brinquedos das duas pessoas separados por ","
    const listaBrinquedosPessoa1 = brinquedosPessoa1.split(",");
    const listaBrinquedosPessoa2 = brinquedosPessoa2.split(",");

    //verificando se os brinquedos sao validos (nao exitem)
    for(let brinquedo of listaBrinquedosPessoa1){
      if(!this.brinquedosValidos.includes(brinquedo)){
        return {erro: "Brinquedo inválido"};
      }
    }
    for(let brinquedo of listaBrinquedosPessoa2){
      if(!this.brinquedosValidos.includes(brinquedo)) return {erro: "Brinquedo inválido"};
    }

    //verificando se existem brinquedos duplicados
    const brinquedosUnicosPessoa1 = new Set(listaBrinquedosPessoa1);//usando set para pegar apenas brinquedos nao repetidos
    const brinquedosUnicosPessoa2 = new Set(listaBrinquedosPessoa2);
    
    //se os tamanhos forem diferentes existe brinquedos duplicados
    if(brinquedosUnicosPessoa1.size !== listaBrinquedosPessoa1.length) return {erro: "Brinquedo inválido"};
    if(brinquedosUnicosPessoa2.size !== listaBrinquedosPessoa2.length) return {erro: "Brinquedo inválido"};

    //armazenando nome dos animais em array
    const listaAnimaisBuscados = ordemAnimais.split(",");

    //verifcando se existe animal duplicado
    const listaAnimaisUnicos = new Set(listaAnimaisBuscados);

    if(listaAnimaisBuscados.length !== listaAnimaisUnicos.size) return {erro: "Animal inválido"};

    let lista = [];
    let quantidadeDeAnimaisPessoa1 = 0;
    let quantidadeDeAnimaisPessoa2 = 0;
    let brinquedosUsadosPessoa1 = [];
    let brinquedosUsadosPessoa2 = [];

    //iterando sobre animais nao duplicados 
    for(let nomeAnimal of listaAnimaisBuscados){
      let resultado;

      //verificando se animal existe
      if(!this.listaDeAnimais.has(nomeAnimal)) return {erro: "Animal inválido"};

      const animalAtual = this.listaDeAnimais.get(nomeAnimal);
      
      let brinquedosIguaisPessoa1 = listaBrinquedosPessoa1.filter(b => animalAtual.listaDeBrinquedos.includes(b)); //array para armazenar brinquedos que da lista de pessoas que sejam iguais do animal
      let brinquedosIguaisPessoa2 = listaBrinquedosPessoa2.filter(b => animalAtual.listaDeBrinquedos.includes(b));

      //se a pessoa 1 e pessoa 2 oferecem a lista certa para o animal (nenhum pode adotar)
      if(this.podeAdotar(animalAtual.listaDeBrinquedos, brinquedosIguaisPessoa1) && this.podeAdotar(animalAtual.listaDeBrinquedos, brinquedosIguaisPessoa2)){
        resultado = nomeAnimal + " - abrigo";
      }
      else if(nomeAnimal !== "Loco"){
        //se a pessoa 1 pode adotar o animal
        if(this.podeAdotar(animalAtual.listaDeBrinquedos, brinquedosIguaisPessoa1) && quantidadeDeAnimaisPessoa1 < 3){
          //se o animal for gato
          if(animalAtual.especie === "gato"){

            if(quantidadeDeAnimaisPessoa1 === 0){
              //primeiro animal, nao precisa verificar brinquedos ja utilizados
              resultado = nomeAnimal + " - pessoa 1";
              quantidadeDeAnimaisPessoa1++;
              for(let brinquedo of animalAtual.listaDeBrinquedos){
                brinquedosUsadosPessoa1.push(brinquedo);
              }

            }else{
              //verificar se brinquedo do gato ja esta sendo utilizado
              let existeBrinquedoUtilizado = false;
              //verificando se o brinquedo que o gato quer ja esta sendo utilizado
              for(let brinquedo of animalAtual.listaDeBrinquedos){
                for(let brinquedoUsado of brinquedosUsadosPessoa1){
                  if(brinquedo === brinquedoUsado) existeBrinquedoUtilizado = true;
                }
              }
              if(!existeBrinquedoUtilizado){//pessoa pode adotar gato
                resultado = nomeAnimal + " - pessoa 1";
                quantidadeDeAnimaisPessoa1++;
                for(let brinquedo of animalAtual.listaDeBrinquedos){
                  brinquedosUsadosPessoa1.push(brinquedo);
                }
              }
              else{
                resultado = nomeAnimal + " - abrigo";
              }
            }
          }else{//nao eh um gato
            resultado = nomeAnimal + " - pessoa 1";
            quantidadeDeAnimaisPessoa1++;
          }
        }
        //se a pessoa 2 pode adotar o animal
        else if(this.podeAdotar(animalAtual.listaDeBrinquedos, brinquedosIguaisPessoa2) && quantidadeDeAnimaisPessoa2 < 3){
          
          if(animalAtual.especie === "gato"){//se o animal for gato
            if(quantidadeDeAnimaisPessoa2 === 0){
              //primeiro animal, nao precisa verificar brinquedos ja utilizados
              resultado = nomeAnimal + " - pessoa 2";
              quantidadeDeAnimaisPessoa2++;
              for(let brinquedo of animalAtual.listaDeBrinquedos){
                brinquedosUsadosPessoa2.push(brinquedo);
              }
            }else{
              //verificar se brinquedo do gato ja esta sendo utilizado
              let existeBrinquedoUtilizado = false;
              //verificando se o brinquedo que o gato quer ja esta sendo utilizado
              for(let brinquedo of animalAtual.listaDeBrinquedos){
                for(let brinquedoUsado of brinquedosUsadosPessoa2){
                  if(brinquedo === brinquedoUsado) existeBrinquedoUtilizado = true;
                }
              }
              if(!existeBrinquedoUtilizado){//pessoa pode adotar gato
                resultado = nomeAnimal + " - pessoa 2";
                quantidadeDeAnimaisPessoa2++;
                for(let brinquedo of animalAtual.listaDeBrinquedos){
                  brinquedosUsadosPessoa2.push(brinquedo);
                }
              }
              else{
                resultado = nomeAnimal + " - abrigo";
              }
            } 
            
          }else{//nao e um gato
            resultado = nomeAnimal + " - pessoa 2";
            quantidadeDeAnimaisPessoa2++;
          }
        }
        else{//nao pode adotar
          resultado = nomeAnimal + " - abrigo";
        }
      }else {//caso for o loco
         if(listaBrinquedosPessoa1.includes("SKATE") && listaBrinquedosPessoa1.includes("RATO")){
          if(quantidadeDeAnimaisPessoa1 > 0){
            resultado = nomeAnimal + " - pessoa 1";
            quantidadeDeAnimaisPessoa1++;
          }else{
            resultado = nomeAnimal + " - abrigo";
          }
        }else if(listaBrinquedosPessoa2.includes("SKATE") && listaBrinquedosPessoa2.includes("RATO")){
          if(quantidadeDeAnimaisPessoa2 > 0){
            resultado = nomeAnimal + " - pessoa 2";
            quantidadeDeAnimaisPessoa2++;
          }else{
            resultado = nomeAnimal + " - abrigo";
          }
        }else{
          resultado = nomeAnimal + " - abrigo";
        }
      }

      lista.push(resultado);
    }
    lista.sort();
    return {lista};
  }
}


export { AbrigoAnimais as AbrigoAnimais };
