/* ==========================================================
   EcoRobo
   Quiz pós-escaneamento
   ----------------------------------------------------------
   5 perguntas por categoria, indexadas pela chave canônica
   (plastic, metal... — ver utils/categories.js). A tela de Resultado
   sorteia QUIZ_PERGUNTAS_POR_RODADA delas e embaralha as
   alternativas.

   "correta" é o índice (0 a 3) da alternativa certa dentro de
   "opcoes". A explicação aparece como feedback depois que o
   aluno responde, acertando ou errando.

   Conteúdo: Vinicius (02/12/2026).
========================================================== */

export const QUIZ_PERGUNTAS_POR_RODADA = 3;

export const QUIZ_POR_CATEGORIA = {

    // Plástico
    plastic: [
        {
            pergunta: "Qual é uma das principais vantagens de reciclar o plástico?",
            opcoes: [
                "Aumentar a quantidade de lixo nos aterros.",
                "Reduzir o consumo de recursos naturais e a poluição.",
                "Transformar todo plástico em alimento.",
                "Fazer com que o plástico desapareça imediatamente."
            ],
            correta: 1,
            explicacao: "A reciclagem permite reaproveitar o plástico na fabricação de novos produtos, diminuindo a necessidade de produzir plástico novo e reduzindo a quantidade de resíduos descartados no ambiente."
        },
        {
            pergunta: "Qual destes objetos geralmente é feito de plástico reciclável?",
            opcoes: [
                "Garrafa PET.",
                "Casca de banana.",
                "Copo de vidro.",
                "Lata de alumínio."
            ],
            correta: 0,
            explicacao: "Garrafas PET são feitas de um tipo de plástico que pode ser reciclado e transformado em novos produtos, como embalagens, tecidos e outros objetos."
        },
        {
            pergunta: "O que devemos fazer antes de descartar uma embalagem plástica para reciclagem?",
            opcoes: [
                "Queimá-la.",
                "Enterrá-la.",
                "Retirar o excesso de resíduos e, se necessário, limpá-la.",
                "Misturá-la com restos de comida."
            ],
            correta: 2,
            explicacao: "Embalagens com restos de alimentos podem contaminar outros materiais recicláveis. Retirar o excesso de resíduos ajuda a manter o material adequado para a triagem e reciclagem."
        },
        {
            pergunta: "Por que o descarte incorreto de plásticos é perigoso para os animais?",
            opcoes: [
                "Porque os plásticos produzem oxigênio.",
                "Porque os animais podem ingerir plástico ou ficar presos nele.",
                "Porque o plástico serve de alimento para todos os animais.",
                "Porque o plástico desaparece quando entra em contato com a água."
            ],
            correta: 1,
            explicacao: "Muitos animais confundem pedaços de plástico com alimentos. Além disso, embalagens e outros resíduos podem prender seus corpos, causando ferimentos e até a morte."
        },
        {
            pergunta: "Qual atitude ajuda a diminuir a quantidade de resíduos plásticos?",
            opcoes: [
                "Utilizar sacolas descartáveis todos os dias.",
                "Jogar embalagens na rua.",
                "Comprar produtos com excesso de embalagens.",
                "Utilizar garrafas e sacolas reutilizáveis."
            ],
            correta: 3,
            explicacao: "Produtos reutilizáveis diminuem a necessidade de consumir embalagens descartáveis. Pequenas mudanças de hábito ajudam a reduzir a produção de resíduos plásticos."
        }
    ],

    // Metal
    metal: [
        {
            pergunta: "Qual destes materiais pode ser reciclado como metal?",
            opcoes: [
                "Lata de alumínio.",
                "Casca de ovo.",
                "Garrafa PET.",
                "Folha de papel."
            ],
            correta: 0,
            explicacao: "As latas de alumínio são recicláveis e podem ser transformadas em novas latas e outros produtos metálicos. A reciclagem desse material também economiza energia."
        },
        {
            pergunta: "Qual é uma vantagem da reciclagem do alumínio?",
            opcoes: [
                "Aumentar a poluição do ar.",
                "Impedir o crescimento das plantas.",
                "Economizar energia e recursos naturais.",
                "Transformar metal em plástico."
            ],
            correta: 2,
            explicacao: "Produzir alumínio a partir de material reciclado consome muito menos energia do que produzir alumínio a partir da matéria-prima extraída da natureza."
        },
        {
            pergunta: "O que pode acontecer quando metais são descartados incorretamente na natureza?",
            opcoes: [
                "Eles se transformam em água potável.",
                "Podem causar contaminação e prejudicar o ambiente.",
                "Desaparecem em poucos minutos.",
                "Melhoram a qualidade do solo automaticamente."
            ],
            correta: 1,
            explicacao: "Alguns resíduos metálicos podem liberar substâncias prejudiciais ao ambiente, especialmente quando possuem componentes químicos ou estão associados a outros materiais perigosos."
        },
        {
            pergunta: "Qual destes objetos deve ser separado para a reciclagem de metais?",
            opcoes: [
                "Garrafa de vidro.",
                "Jornal usado.",
                "Restos de frutas.",
                "Lata de refrigerante."
            ],
            correta: 3,
            explicacao: "Latas de refrigerante geralmente são feitas de alumínio, um material que pode ser reciclado e reaproveitado na fabricação de novos produtos."
        },
        {
            pergunta: "O que acontece com o metal durante o processo de reciclagem?",
            opcoes: [
                "Ele pode ser processado e transformado em novos produtos.",
                "Ele vira matéria orgânica.",
                "Ele se transforma em água.",
                "Ele deixa de existir completamente."
            ],
            correta: 0,
            explicacao: "Os metais são separados, preparados e encaminhados para processos industriais, nos quais podem ser derretidos e utilizados na fabricação de novos objetos."
        }
    ],

    // Vidro
    glass: [
        {
            pergunta: "Qual destes objetos é feito de vidro?",
            opcoes: [
                "Garrafa PET.",
                "Lata de alumínio.",
                "Pote de conserva.",
                "Caixa de papelão."
            ],
            correta: 2,
            explicacao: "Potes de conserva geralmente são fabricados com vidro, material que pode ser reciclado e transformado em novas embalagens."
        },
        {
            pergunta: "Qual é uma característica importante do vidro?",
            opcoes: [
                "Não pode ser reciclado.",
                "Pode ser reciclado diversas vezes sem perder significativamente suas propriedades.",
                "Desaparece em poucos dias na natureza.",
                "É produzido apenas com plástico."
            ],
            correta: 1,
            explicacao: "O vidro pode ser triturado e derretido para produzir novas embalagens. Quando separado corretamente, pode retornar ao ciclo de produção várias vezes."
        },
        {
            pergunta: "O que devemos fazer com um vidro quebrado antes de descartá-lo?",
            opcoes: [
                "Jogá-lo solto no lixo comum.",
                "Misturá-lo com restos de comida.",
                "Deixá-lo na rua.",
                "Embalá-lo de forma segura e identificar que está quebrado."
            ],
            correta: 3,
            explicacao: "Cacos de vidro podem machucar pessoas que trabalham na coleta e na separação dos resíduos. Por isso, devem ser embalados de maneira resistente e identificados."
        },
        {
            pergunta: "Por que o descarte incorreto de vidro pode ser perigoso?",
            opcoes: [
                "Porque os cacos podem causar ferimentos em pessoas e animais.",
                "Porque o vidro atrai insetos.",
                "Porque o vidro se transforma em fumaça.",
                "Porque ele contamina o ar imediatamente."
            ],
            correta: 0,
            explicacao: "Pedaços de vidro quebrado podem provocar cortes e ferimentos. O descarte seguro ajuda a proteger tanto a população quanto os profissionais da coleta."
        },
        {
            pergunta: "Qual destes itens geralmente não deve ser colocado junto com embalagens de vidro recicláveis?",
            opcoes: [
                "Garrafa de vidro.",
                "Pote de conserva.",
                "Espelho.",
                "Frasco de vidro."
            ],
            correta: 2,
            explicacao: "Espelhos possuem uma composição e camadas diferentes das embalagens de vidro comuns. Por isso, geralmente não são aceitos na reciclagem convencional de garrafas e potes."
        }
    ],

    // Papel
    paper: [
        {
            pergunta: "Qual destes materiais pode ser reciclado como papel?",
            opcoes: [
                "Casca de laranja.",
                "Jornal usado.",
                "Garrafa de vidro.",
                "Lata de alumínio."
            ],
            correta: 1,
            explicacao: "Jornais são feitos de fibras de papel que podem ser reaproveitadas na fabricação de novos produtos, como folhas, caixas e embalagens."
        },
        {
            pergunta: "Qual é uma vantagem da reciclagem do papel?",
            opcoes: [
                "Aumentar o desmatamento.",
                "Produzir mais lixo.",
                "Reduzir a necessidade de matéria-prima virgem e ajudar a preservar árvores.",
                "Impedir a reutilização de materiais."
            ],
            correta: 2,
            explicacao: "A reciclagem permite reaproveitar fibras de papel já utilizadas, diminuindo a necessidade de produzir papel exclusivamente com fibras novas e contribuindo para economizar recursos naturais."
        },
        {
            pergunta: "Por que papéis engordurados ou sujos de alimentos podem atrapalhar a reciclagem?",
            opcoes: [
                "Porque podem contaminar outros materiais e dificultar o processo.",
                "Porque se transformam em plástico.",
                "Porque ficam mais fáceis de reciclar.",
                "Porque produzem energia sozinhos."
            ],
            correta: 0,
            explicacao: "Gordura e restos de alimentos podem comprometer a qualidade das fibras e contaminar outros papéis durante a triagem. Por isso, papéis muito sujos geralmente não são aceitos na reciclagem comum."
        },
        {
            pergunta: "Qual atitude ajuda a economizar papel no dia a dia?",
            opcoes: [
                "Imprimir todos os documentos várias vezes.",
                "Jogar folhas usadas fora imediatamente.",
                "Utilizar apenas uma face das folhas.",
                "Aproveitar os dois lados das folhas antes de descartá-las."
            ],
            correta: 3,
            explicacao: "Utilizar os dois lados das folhas reduz o consumo de papel e evita desperdícios. Reutilizar materiais antes de descartá-los também faz parte do consumo consciente."
        },
        {
            pergunta: "O que pode ser produzido a partir do papel reciclado?",
            opcoes: [
                "Vidro e alumínio.",
                "Novas folhas, caixas de papelão e embalagens.",
                "Combustível para carros.",
                "Garrafas de plástico."
            ],
            correta: 1,
            explicacao: "O papel reciclado pode ser transformado em diversos produtos, como caixas, embalagens, papel para impressão e outros materiais feitos de fibras de celulose."
        }
    ],

    // Orgânico
    organic: [
        {
            pergunta: "Qual destes resíduos é considerado orgânico?",
            opcoes: [
                "Lata de refrigerante.",
                "Garrafa PET.",
                "Casca de banana.",
                "Pote de vidro."
            ],
            correta: 2,
            explicacao: "Cascas de frutas são resíduos orgânicos, pois têm origem biológica e podem se decompor naturalmente. Muitas delas também podem ser utilizadas na compostagem."
        },
        {
            pergunta: "O que é compostagem?",
            opcoes: [
                "Um processo de transformação de resíduos orgânicos em adubo.",
                "Uma técnica para fabricar plástico.",
                "Um método de transformar vidro em metal.",
                "Um processo de queimar todo tipo de lixo."
            ],
            correta: 0,
            explicacao: "A compostagem utiliza a ação de microrganismos para decompor resíduos orgânicos, transformando-os em um material rico em nutrientes que pode ser utilizado para melhorar o solo."
        },
        {
            pergunta: "Qual destes materiais pode ser utilizado na compostagem doméstica?",
            opcoes: [
                "Pilhas usadas.",
                "Restos de frutas e verduras.",
                "Pedaços de vidro.",
                "Embalagens plásticas."
            ],
            correta: 1,
            explicacao: "Restos de frutas e verduras são materiais orgânicos que podem ser decompostos em uma composteira. Eles ajudam a produzir adubo e reduzem a quantidade de resíduos enviados aos aterros."
        },
        {
            pergunta: "Qual é um benefício da compostagem?",
            opcoes: [
                "Aumentar a quantidade de lixo nos aterros.",
                "Produzir materiais tóxicos.",
                "Impedir o crescimento das plantas.",
                "Transformar resíduos orgânicos em adubo que pode enriquecer o solo."
            ],
            correta: 3,
            explicacao: "O composto produzido durante a compostagem pode fornecer nutrientes e melhorar as condições do solo, ajudando no desenvolvimento das plantas."
        },
        {
            pergunta: "O que devemos evitar colocar em uma composteira doméstica comum?",
            opcoes: [
                "Cascas de frutas.",
                "Folhas secas.",
                "Pilhas e baterias.",
                "Restos de verduras."
            ],
            correta: 2,
            explicacao: "Pilhas e baterias contêm componentes que podem liberar substâncias perigosas. Elas não são resíduos orgânicos e devem ser encaminhadas a pontos específicos de coleta."
        }
    ]

};
