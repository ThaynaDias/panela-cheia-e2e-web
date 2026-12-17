import { Address } from "../pages/CheckoutPage";

export const usuairioCliente = {
  email: "cliente@panelacheia.com",
  senha: "Senha@123",
};

export const enderecoValido: Address = {
  cep: "01001-000",
  street: "Rua Augusta",
  number: "100",
  complement: "Apto 101",
  neighborhood: "São Paulo",
  city: "São Paulo",
};

export const cepsInvalidos = [
  { caso: "menos de 8 dígitos", cep: "01001-00" },
  { caso: "mais de 8 dígitos", cep: "01001-0000" },
  { caso: "sem hífen e com 9 dígitos", cep: "010010000" },
];


export const messageErroCepInvalido = "CEP inválido.";

export const messageCarrinho = "Baião de dois adicionado ao carrinho";
