/**
 * Calendário de pagamento do Bolsa Família, por final do NIS.
 *
 * COMO ATUALIZAR (mensalmente): troque `mesReferencia`, `periodo`, `atualizadoEm`
 * e o array `datas`. Dado de pagamento vencido é pior que dado ausente — é a
 * primeira coisa que a pessoa vem conferir.
 *
 * A PARTIR DE 2027 (Portaria MDS nº 1.243/2026):
 *  - Janeiro e fevereiro de 2027 são meses de transição, com quatro dias de
 *    pagamento: final 1 no primeiro, final 2 no segundo, final 3 no terceiro,
 *    e finais 4, 5, 6, 7, 8, 9 e 0 no quarto.
 *  - A partir de março de 2027, também são quatro dias úteis consecutivos:
 *    1 e 2; 3, 4 e 5; 6, 7 e 8; 9 e 0.
 *  - Municípios em emergência/calamidade podem ter datas diferentes.
 * Use sempre o calendário oficial do MDS para conferir as datas de cada mês.
 */
export interface DiaPagamento {
  /** Último número do NIS, antes do dígito ("0" a "9"). */
  nis: string;
  /** Dia do pagamento, por extenso (ex.: "18 de junho"). */
  dia: string;
  /** Data ISO (YYYY-MM-DD), usada para ordenação e schema. */
  iso: string;
}

export interface Calendario {
  mesReferencia: string;
  periodo: string;
  /** Última atualização desta tabela (ISO). */
  atualizadoEm: string;
  fonte: { label: string; href: string };
  datas: DiaPagamento[];
}

export const CALENDARIO: Calendario = {
  mesReferencia: "janeiro de 2027",
  periodo: "18 a 21 de janeiro",
  atualizadoEm: "2026-12-29",
  fonte: {
    label: "Bolsa Família terá calendário de pagamentos concentrado em quatro dias úteis — MDS (gov.br)",
    href: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/bolsa-familia-tera-calendario-de-pagamentos-concentrado-em-quatro-dias-uteis",
  },
  // Janeiro/2027 é mês de transição (Portaria MDS nº 1.243/2026).
  datas: [
    { nis: "1", dia: "18 de janeiro", iso: "2027-01-18" },
    { nis: "2", dia: "19 de janeiro", iso: "2027-01-19" },
    { nis: "3", dia: "20 de janeiro", iso: "2027-01-20" },
    { nis: "4", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "5", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "6", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "7", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "8", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "9", dia: "21 de janeiro", iso: "2027-01-21" },
    { nis: "0", dia: "21 de janeiro", iso: "2027-01-21" },
  ],
};
