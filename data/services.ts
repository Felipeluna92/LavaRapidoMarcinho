export type Vehicle = {
  id: string;
  code: string;
  name: string;
  note: string;
  lavagem: number;
  ducha: number;
};

export const vehicles: Vehicle[] = [
  { id: "sedan", code: "01", name: "Sedan & Hatch", note: "Onix, HB20, Corolla, Civic…", lavagem: 80, ducha: 50 },
  { id: "suv", code: "02", name: "SUV", note: "Tracker, Compass, T-Cross…", lavagem: 90, ducha: 60 },
  { id: "pickup", code: "03", name: "Camionete", note: "Hilux, S10, Ranger, Toro…", lavagem: 120, ducha: 70 },
];

export const extras = [
  { id: "motor", code: "04", name: "Lavagem de motor", note: "Limpeza do cofre com cuidado com a parte elétrica", price: 120 as number | null },
  { id: "moto", code: "05", name: "Motos", note: "Limpeza completa, acabamento e proteção", price: null as number | null },
];

// TODO: confirmar com o Marcinho o que exatamente entra em cada pacote.
export const packages = {
  lavagem: { label: "Lavagem completa", desc: "Por fora e por dentro: espuma, aspiração, painel e acabamento." },
  ducha: { label: "Ducha", desc: "Lavagem externa caprichada, para manter o carro em dia." },
};

export const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;
