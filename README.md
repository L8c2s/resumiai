# ResumiAI

**Assistente de estudos** desenvolvido como trabalho da disciplina de Projeto Integrador.

A ideia do ResumiAI é ajudar estudantes a transformar conteúdos longos (PDFs, imagens, páginas da web ou textos) em resumos curtos e organizados, facilitando a revisão e o estudo.

> ⚠️ **Atenção:** este é um protótipo. **A parte de Inteligência Artificial ainda não funciona.** Os resumos são simulados para demonstrar como o aplicativo deverá funcionar.

## Como usar

O projeto não precisa de instalação nem de servidor. Basta baixar os arquivos e abrir o `index.html` no navegador.

1. Na tela inicial, clique em **+ Novo Resumo**.
2. Escolha a fonte do conteúdo: **PDF**, **Imagem**, **Link** ou **Texto**.
3. Envie o arquivo, informe o link ou cole o texto.
4. Escolha o tamanho (**Curto**, **Médio** ou **Longo**) e o formato (**Texto Corrido**, **Tópicos**, **Acadêmico** ou **Simplificado**).
5. Clique em **Gerar Resumo** e aguarde o processamento.

## Telas do aplicativo

| Tela | O que mostra |
|---|---|
| **Início** | Quantidade de resumos (total, PDFs, links e imagens) e os dois mais recentes |
| **Histórico** | Todos os resumos |
| **Nova fonte** | Escolha entre PDF, imagem, link ou texto |
| **Configuração** | Envio do conteúdo e escolha do tamanho e formato |
| **Resumo** | O resumo, o texto original, o tempo estimado de leitura e as opções de exportar e compartilhar |

## O que já funciona

- Navegação entre todas as telas
- Seleção de arquivos (clicando ou arrastando) e verificação do tipo
- Validação dos campos antes de gerar o resumo
- Histórico dos resumos criados, que continua salvo no navegador depois de fechar a página
- Exportação em PDF, pela janela de impressão do navegador
- Compartilhamento do resumo (ou cópia para a área de transferência)
- Layout adaptado para telas de celular

## O que ainda é simulado

- **Não há IA:** nenhum conteúdo é realmente analisado ou resumido.
- **PDF e imagem:** o arquivo não é lido, apenas o nome dele é usado. A extração de texto de imagens (OCR) ainda não existe.
- **Link:** a página não é acessada.
- Nos três casos acima, o resumo exibido é um **texto de exemplo** sobre Inteligência Artificial.
- **Texto colado:** o "resumo" é formado apenas pelas primeiras frases do próprio texto (2 no Curto, 4 no Médio e 8 no Longo).
- **Formatos:** somente a opção **Tópicos** muda o resultado, e apenas para textos colados.
- Os resumos que já aparecem no histórico são exemplos de demonstração e entram na contagem da tela inicial.

## Próximos passos

- Integrar um modelo de IA para gerar os resumos de verdade
- Ler o conteúdo de PDFs e páginas da web
- Extrair texto de imagens com OCR
- Aplicar o formato escolhido ao resultado

## Tecnologias

- **HTML:** estrutura da página
- **CSS:** aparência e adaptação a diferentes telas
- **JavaScript:** funcionamento do aplicativo, sem bibliotecas externas
- **localStorage:** armazenamento do histórico no próprio navegador (os dados não são enviados a nenhum servidor pelo aplicativo)

## Licença

Distribuído sob a licença [GNU AGPL v3](LICENSE).
