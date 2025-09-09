import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

   test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });
 
  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

    test('Uma pessoa não pode levar mais de três animais para casa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('LASER,RATO,BOLA,SKATE,CAIXA,NOVELO',
      'Vassoura', 'Bebe,Loco,Bola,Rex');

      expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
      expect(resultado.lista[1]).toBe('Bola - pessoa 1');
      expect(resultado.lista[2]).toBe('Loco - pessoa 1');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Loco não se importa com a ordem dos seus brinquedos desde que tenha outro animal como companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('LASER,RATO,BOLA,SKATE',
      'Vassoura', 'Bebe,Loco');
      expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
      expect(resultado.lista[1]).toBe('Loco - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Loco não pode ir para casa sem amigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('LASER,RATO,BOLA,SKATE',
      'Vassoura', 'Loco,Bebe');
      expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
      expect(resultado.lista[1]).toBe('Loco - abrigo');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Gatos não dividem seus brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO,LASER',
      'BOLA,LASER', 'Fofo,Mimi');
      expect(resultado.lista[0]).toBe('Fofo - pessoa 1');
      expect(resultado.lista[1]).toBe('Mimi - pessoa 2');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });
});
