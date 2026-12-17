# AR do EcoRobo — status

Miguel, os modelos 3D e os cartões entraram no app (17/12/2026) 🎉

## Como está funcionando

- **Cartões (marcadores):** `ar/marcadores/<categoria>.jpg` (plastic, metal, glass, paper, organic). É o que a pessoa imprime ou mostra na tela.
- **Alvos do MindAR:** `ar/targets/<categoria>.mind`, **um arquivo por categoria**.
- **Modelos:** `ar/modelos/*.glb`, ligados à categoria em `MODELOS_POR_CATEGORIA` (`ar/scripts/ar.js`):

| Categoria | Modelos |
|---|---|
| Plástico | PlasticBottles + PlasticBag |
| Metal | Lata_coca + Lata_pepsi |
| Vidro | GlassBottle + GlassJar |
| Papel | PaperNewspaper |
| Orgânico | OrganicWaste |

- O app manda a categoria escaneada, a AR carrega o alvo e os modelos dela, e os modelos aparecem **centralizados e no tamanho certo** em cima do cartão (ajuste automático no código, os `.glb` não foram mexidos).
- Testado no Chromium com uma câmera simulada filmando cada cartão: reconheceu os 5 em ~3 s.

## ⚠️ Por que um `.mind` por categoria (e não um com os 5)

O MindAR enxerga **em preto e branco**, então a cor do cartão não ajuda. Os 5 cartões têm o **mesmo robô e o mesmo símbolo de reciclagem** no meio, e no teste quase todo cartão era reconhecido como qualquer um dos 5 alvos. Com um arquivo único, apontar pro cartão de Metal podia mostrar o modelo de Plástico.

Como o app já sabe a categoria, carregar só o alvo dela resolve: o modelo é sempre o certo. Efeito colateral: qualquer um dos 5 cartões "liga" a AR.

**Se quiser "um cartão = um modelo"** (apontar pro cartão e ele descobrir sozinho a categoria): os cartões precisam ser bem diferentes **em preto e branco**, por exemplo cada um com um desenho grande e diferente ocupando a maior parte da imagem. Aí dá pra compilar um `targets.mind` com os 5 e usar 5 âncoras.

## Ajustes feitos só no código (vale corrigir no Blender)

- **GlassBottle / GlassJar:** usam *transmission* (vidro físico). Na AR não tem cena atrás do vidro, só o vídeo da câmera, então a garrafa sumia e o pote ficava escuro. O código troca por vidro semitransparente com reflexo.
- **GlassJar:** a textura base é marrom-escura, então o pote parece cheio. Se a ideia era pote vazio, vale clarear a textura.
- **PlasticBottles:** os materiais vieram **brancos**, sem a cor. O código pinta pelo nome do material (`Blue_bottle` → azul, `Red_cap` → vermelho...). O ideal é exportar com a cor.
- **Tamanho dos arquivos:** OrganicWaste tem 3,7 MB e as latas ~1,1 MB cada (29 mil triângulos). No celular, quanto mais leve, mais rápido abre. Dá pra reduzir no Blender (*Decimate*) ou exportar com compressão Draco.

## Arquivos antigos

- `targets.mind` e `marcador-teste.png` (teste) foram removidos.
- `cansScaleUpdate.glb` / `canScaleUpdate.usdz` continuam, porque `pages/native.html` ainda usa.
