/**
 * Calendário de pagamento do Bolsa Família, por final do NIS.
 *
 * COMO ATUALIZAR (mensalmente): troque `mesReferencia`, `periodo`, `atualizadoEm`
 * e o array `datas`. Dado de pagamento vencido é pior que dado ausente — é a
 * primeira coisa que a pessoa vem conferir.
 *
 * A REGRA OFICIAL (MDS/Caixa) é determinística e permite conferir a tabela:
 * o pagamento cai nos **últimos dez dias úteis** do mês, escalonado pelo final
 * do NIS — final 1 no primeiro dia, final 0 no último. Sábados, domingos e
 * feriados nacionais não contam.
 *
 * ⚠ DUAS EXCEÇÕES que a regra não cobre — sempre confira a fonte oficial:
 *   1. **Dezembro** é antecipado (concentrado no começo do mês).
 *   2. Municípios em **emergência/calamidade** recebem tudo no primeiro dia,
 *      sem escalonamento.
 *
 * Também confira feriados nacionais no mês (ex.: 2/11, 15/11, 20/11, 25/12),
 * que empurram as datas.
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
  mesReferencia: "dezembro de 2026",
  periodo: "10 de dezembro (data única, excepcional)",
  atualizadoEm: "2026-12-10",
  fonte: {
    label: "Bolsa Família terá pagamento antecipado para 10 de dezembro — MDS (gov.br)",
    href: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/bolsa-familia-tera-pagamento-antecipado-para-10-de-dezembro",
  },
  // Dezembro/2026 é excepcional: a Portaria MDS nº 1.232/2026 (30/11/2026)
  // unificou o pagamento numa única data para todos os finais de NIS, medida
  // preventiva ligada ao El Niño (ver /noticias/bolsa-familia-pagamento-unico-dezembro-2026).
  // Volte ao escalonamento normal por final de NIS a partir de janeiro/2027,
  // assim que o MDS publicar o calendário do novo ano.
  datas: [
    { nis: "1", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "2", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "3", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "4", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "5", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "6", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "7", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "8", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "9", dia: "10 de dezembro", iso: "2026-12-10" },
    { nis: "0", dia: "10 de dezembro", iso: "2026-12-10" },
  ],
};
