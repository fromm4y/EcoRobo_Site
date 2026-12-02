/* ==========================================================
   EcoRobo
   Pontos de descarte — Barueri (SP)
   ----------------------------------------------------------
   Gerado a partir da planilha "EcoRobo_Pontos_de_Descarte_
   Barueri.xlsx" (pesquisa do Vinicius, versão 02/12/2026).

   Só entram pontos confirmados por fonte oficial ou pela
   própria instituição. Cooperyara e empresas privadas ficaram
   de fora até confirmação direta (ver aba "Referencias e
   observacoes" da planilha).

   ATENÇÃO: os horários e regras de cadastro dos Ecopontos
   divergem entre páginas da Prefeitura — por isso o app mostra
   "ligue antes". Atualizar aqui quando a Prefeitura confirmar.

   tipo: "ecoponto" | "pilhas" | "eletronicos"
========================================================== */

export const PONTOS_ATUALIZADOS_EM = "02/12/2026";

export const PONTOS_DESCARTE = [
    {
        "id": "ECO-001",
        "nome": "Ecoponto Jardim Belval",
        "tipo": "ecoponto",
        "endereco": "Avenida das Nações, 705, Jardim Belval",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Recicláveis; eletrônicos; pneus; madeira; metais; pilhas e baterias; entulho; materiais ferrosos; lâmpadas; óleo de cozinha; medicamentos (conforme orientação municipal)",
        "horario": "Em confirmação com a Prefeitura (as páginas oficiais divergem). Ligue antes de ir.",
        "contato": "(11) 4375-2420",
        "orientacoes": "Não recebe lixo doméstico comum, resíduos químicos nem hospitalares. Pode haver exigência de cadastro prévio: confirme por telefone.",
        "fonte": "https://portal.barueri.sp.gov.br/secretarias/secretaria-servicos-municipais/ecopontos"
    },
    {
        "id": "ECO-002",
        "nome": "Ecoponto Pindorama",
        "tipo": "ecoponto",
        "endereco": "Rua Afonso Crudo, 235, Pindorama",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Recicláveis; eletrônicos; pneus; madeira; metais; pilhas e baterias; entulho; materiais ferrosos; lâmpadas; óleo de cozinha; medicamentos (conforme orientação municipal)",
        "horario": "Em confirmação com a Prefeitura (as páginas oficiais divergem). Ligue antes de ir.",
        "contato": "(11) 4161-4483",
        "orientacoes": "Não recebe lixo doméstico comum, resíduos químicos nem hospitalares. Pode haver exigência de cadastro prévio: confirme por telefone.",
        "fonte": "https://portal.barueri.sp.gov.br/secretarias/secretaria-servicos-municipais/ecopontos"
    },
    {
        "id": "ECO-003",
        "nome": "Ecoponto Bairro dos Altos",
        "tipo": "ecoponto",
        "endereco": "Estrada Dr. Cícero Borges de Morais, 2235, Bairro dos Altos",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Recicláveis; eletrônicos; pneus; madeira; metais; pilhas e baterias; entulho; materiais ferrosos; lâmpadas; óleo de cozinha; medicamentos (conforme orientação municipal)",
        "horario": "Em confirmação com a Prefeitura (as páginas oficiais divergem). Ligue antes de ir.",
        "contato": "(11) 4375-2420",
        "orientacoes": "Não recebe lixo doméstico comum, resíduos químicos nem hospitalares. Pode haver exigência de cadastro prévio: confirme por telefone.",
        "fonte": "https://portal.barueri.sp.gov.br/secretarias/secretaria-servicos-municipais/ecopontos"
    },
    {
        "id": "ECO-004",
        "nome": "Ecoponto Parque Imperial",
        "tipo": "ecoponto",
        "endereco": "Rua Duarte da Costa, s/n, Parque Imperial",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Recicláveis; eletrônicos; pneus; madeira; metais; pilhas e baterias; entulho; materiais ferrosos; lâmpadas; óleo de cozinha; medicamentos (conforme orientação municipal)",
        "horario": "Em confirmação com a Prefeitura (as páginas oficiais divergem). Ligue antes de ir.",
        "contato": "(11) 4375-2420",
        "orientacoes": "Não recebe lixo doméstico comum, resíduos químicos nem hospitalares. Pode haver exigência de cadastro prévio: confirme por telefone.",
        "fonte": "https://portal.barueri.sp.gov.br/secretarias/secretaria-servicos-municipais/ecopontos"
    },
    {
        "id": "ECO-005",
        "nome": "Ecoponto Taddeo Cananéia",
        "tipo": "ecoponto",
        "endereco": "Rua Chico Mendes, 237, Parque Imperial (Parque Taddeo Cananéia)",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Recicláveis; eletrônicos; pneus; madeira; metais; pilhas e baterias; entulho; materiais ferrosos; lâmpadas; óleo de cozinha; medicamentos (conforme orientação municipal)",
        "horario": "Em confirmação com a Prefeitura (as páginas oficiais divergem). Ligue antes de ir.",
        "contato": "(11) 4375-2420",
        "orientacoes": "Não recebe lixo doméstico comum, resíduos químicos nem hospitalares. Pode haver exigência de cadastro prévio: confirme por telefone.",
        "fonte": "https://portal.barueri.sp.gov.br/Noticia/02122025-entenda-como-funciona-a-coleta-seletiva-em-barueri"
    },
    {
        "id": "PIL-001",
        "nome": "Câmara Municipal de Barueri",
        "tipo": "pilhas",
        "endereco": "Alameda Wagih Salles Nemer, 200",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-002",
        "nome": "CRAS do Jardim Silveira",
        "tipo": "pilhas",
        "endereco": "Avenida Presidente Kennedy, 125",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-003",
        "nome": "FIEB Aldeia da Serra",
        "tipo": "pilhas",
        "endereco": "Avenida dos Pinheiros, 400",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-004",
        "nome": "FIEB Alphaville",
        "tipo": "pilhas",
        "endereco": "Avenida Andrômeda, 500",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-005",
        "nome": "FIEB do Engenho Novo",
        "tipo": "pilhas",
        "endereco": "Rua Duque de Caxias, 238",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-006",
        "nome": "FIEB do Jardim Belval",
        "tipo": "pilhas",
        "endereco": "Rua Interna Grupo Bandeirante, 138",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-007",
        "nome": "FIEB do Jardim Maria Cristina",
        "tipo": "pilhas",
        "endereco": "Rua Ilha Porchat, 277",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-008",
        "nome": "FIEB do Jardim Paulista",
        "tipo": "pilhas",
        "endereco": "Estrada Velha de Itapevi, 2679",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-009",
        "nome": "FIEB do Parque Imperial",
        "tipo": "pilhas",
        "endereco": "Rua Tomé de Souza, 259",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-010",
        "nome": "Ganha Tempo Municipal",
        "tipo": "pilhas",
        "endereco": "Avenida Henriqueta Mendes Guerra, 550",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-011",
        "nome": "Parque Dom José",
        "tipo": "pilhas",
        "endereco": "Rua Ângela Mirella, 500",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-012",
        "nome": "Parque Recreativo Taddeo Cananéia",
        "tipo": "pilhas",
        "endereco": "Rua Chico Mendes, 287",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-013",
        "nome": "Praça das Artes",
        "tipo": "pilhas",
        "endereco": "Rua Ministro Rafael de Barros Monteiro, 255",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-014",
        "nome": "Prefeitura de Barueri",
        "tipo": "pilhas",
        "endereco": "Rua Professor João da Mata e Luz, 84",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-015",
        "nome": "Secretaria de Assistência e Desenvolvimento Social",
        "tipo": "pilhas",
        "endereco": "Avenida Vinte e Seis de Março, 115",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-016",
        "nome": "Secretaria de Inovação e Tecnologia",
        "tipo": "pilhas",
        "endereco": "Rua Campos Sales, 222",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-017",
        "nome": "Secretaria de Recursos Naturais e Meio Ambiente",
        "tipo": "pilhas",
        "endereco": "Avenida Henriqueta Mendes Guerra, 1124",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-018",
        "nome": "Secretaria de Segurança Urbana e Defesa Social",
        "tipo": "pilhas",
        "endereco": "Rua da Prata, 725",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-019",
        "nome": "Secretaria de Serviços Municipais",
        "tipo": "pilhas",
        "endereco": "Estrada Velha de Itapevi, 2627",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-020",
        "nome": "SENAI",
        "tipo": "pilhas",
        "endereco": "Alameda Wagih Salles Nemer, 124",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "PIL-021",
        "nome": "Zoonoses",
        "tipo": "pilhas",
        "endereco": "Rua Anhanguera, 200",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Pilhas e baterias usadas",
        "horario": "Não informado. Vale no horário de funcionamento do local.",
        "contato": "Secretaria de Recursos Naturais e Meio Ambiente: (11) 4199-1500",
        "orientacoes": "Recebe pilhas e baterias usadas. Não levar outros eletrônicos ao Papa-Pilhas.",
        "fonte": "https://portal.barueri.sp.gov.br/cidadao/procon-barueri/coleta-seletiva-sema"
    },
    {
        "id": "ELE-001",
        "nome": "CEPAC Barueri – sede / doação de eletrônicos",
        "tipo": "eletronicos",
        "endereco": "Rua Martim Afonso de Souza, 72, Parque Imperial, CEP 06462-130",
        "cidade": "Barueri",
        "estado": "SP",
        "materiais": "Computadores, laptops, TVs, monitores, celulares, tablets, consoles, controles, roteadores, cabos, impressoras, eletrodomésticos, pilhas e baterias (consulte a lista completa no site)",
        "horario": "Segunda a sexta, 8h às 16h30",
        "contato": "(11) 4193-2620 | WhatsApp (11) 9 4222-2043",
        "orientacoes": "A CEPAC informa que recebe eletrônicos para destinação por empresa especializada. A doação pode envolver contribuição de qualquer valor ou apadrinhamento. Para retirada, agendar por telefone/WhatsApp e enviar comprovante. Confirmar condições antes da entrega.",
        "fonte": "https://www.cepacbarueri.org.br/eletronicos-doacao"
    }
];
