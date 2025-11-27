# Plataforma de Estudos - IBGE APM

Uma plataforma completa e interativa para estudar para o concurso do IBGE – Agente de Pesquisas e Mapeamento (APM).

## 📋 Características

- **30+ vídeos do YouTube** organizados em 5 disciplinas
- **Dashboard com estatísticas** de progresso e ofensiva
- **Rastreamento de progresso** por disciplina
- **Tema claro/escuro** para melhor conforto visual
- **Cronograma personalizável** de estudos
- **Persistência de dados** no navegador (localStorage)
- **Design responsivo** para desktop e mobile
- **Player de vídeo integrado** do YouTube

## 📚 Disciplinas

1. **Língua Portuguesa** (6 vídeos)
   - Interpretação e Compreensão de Textos
   - Organização Estrutural dos Textos
   - Coesão e Coerência
   - Modos de Organização do Discurso
   - Tipos de Textos
   - Textos Literários e Não Literários

2. **Raciocínio Lógico Matemático** (9 vídeos)
   - Proposições Lógicas
   - Conectivos e Tabela Verdade
   - Teoria dos Conjuntos
   - Números Inteiros, Racionais e Reais
   - Porcentagem
   - Juros Simples e Compostos
   - Proporcionalidade
   - Medidas
   - Estrutura Lógica

3. **Ética no Serviço Público** (1 vídeo)
   - Código de Ética do IBGE

4. **Geografia** (4 vídeos)
   - Noções Básicas de Cartografia
   - Cartografia Completa
   - Coordenadas Geográficas
   - Escala Numérica e Gráfica

5. **Noções de Informática** (2 vídeos)
   - Sistema Operacional Windows
   - Microsoft Excel 365

## 🚀 Como Usar

### Opção 1: Abrir Diretamente
1. Descompacte o arquivo ZIP
2. Abra o arquivo `index.html` no seu navegador
3. Pronto! A plataforma está pronta para usar

### Opção 2: Com Servidor Local (Recomendado)
Se você tem Python instalado:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Depois acesse: `http://localhost:8000`

Se você tem Node.js:
```bash
npx http-server
```

## 📁 Estrutura de Arquivos

```
plataforma_ibge_apm_simples/
├── index.html          # Página principal
├── README.md           # Este arquivo
├── css/
│   └── style.css       # Estilos da plataforma
├── js/
│   ├── main.js         # Lógica principal
│   ├── data.js         # Dados dos vídeos
│   └── utils.js        # Funções utilitárias
└── public/             # Pasta para assets (imagens, etc)
```

## 🎯 Funcionalidades

### Dashboard
- Acompanhe sua ofensiva (dias consecutivos de estudo)
- Veja o progresso geral em porcentagem
- Monitore o tempo estudado hoje

### Disciplinas
- Acesse todos os vídeos organizados por disciplina
- Veja o progresso de cada disciplina
- Clique em qualquer vídeo para assistir
- Marque vídeos como concluídos

### Cronograma
- Configure quantas horas quer estudar por dia
- Escolha os dias da semana para estudar
- Veja sua programação semanal

### Progresso
- Acompanhe o progresso detalhado de cada disciplina
- Veja quantos vídeos você já concluiu

### Configurações
- Altere seu nome de usuário
- Ative/desative sons motivacionais
- Salve suas preferências

## 💾 Dados Salvos

Todos os seus dados são salvos automaticamente no navegador:
- Progresso de cada vídeo
- Nome do usuário
- Preferências de tema
- Cronograma de estudos
- Configurações

**Nota:** Os dados são salvos localmente. Se você limpar o cache do navegador, os dados serão perdidos.

## 🌐 Deploy

Para colocar a plataforma online, você pode usar:

1. **GitHub Pages** (Gratuito)
   - Faça upload dos arquivos para um repositório GitHub
   - Ative GitHub Pages nas configurações

2. **Netlify** (Gratuito)
   - Arraste e solte a pasta no Netlify
   - Seu site estará online em segundos

3. **Vercel** (Gratuito)
   - Importe o repositório do GitHub
   - Deploy automático

4. **Servidor Web Tradicional**
   - Faça upload dos arquivos via FTP
   - Configure o servidor para servir `index.html`

## 🎨 Personalização

### Adicionar Novos Vídeos
Edite o arquivo `js/data.js` e adicione novos vídeos no array correspondente:

```javascript
{
    id: "pt-007",
    titulo: "Seu Novo Vídeo",
    link: "https://www.youtube.com/watch?v=VIDEO_ID",
    duracao: "1:30:00",
    descricao: "Descrição do vídeo",
    status: "nao-iniciado"
}
```

### Alterar Cores
Edite o arquivo `css/style.css` e modifique as variáveis CSS no início do arquivo:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1cb0f6;
    /* ... outras cores ... */
}
```

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile (iOS/Android)

## 🤝 Suporte

Se encontrar algum problema:
1. Verifique se o navegador está atualizado
2. Limpe o cache do navegador
3. Tente em outro navegador
4. Verifique se os links dos vídeos estão funcionando

## 📝 Licença

Esta plataforma foi criada para fins educacionais.

## 🎓 Dicas de Estudo

1. **Estabeleça uma rotina:** Use o cronograma para manter a consistência
2. **Marque como concluído:** Isso ajuda a manter o progresso visível
3. **Revise regularmente:** Não assista apenas uma vez
4. **Faça anotações:** Pause o vídeo e anote pontos importantes
5. **Pratique exercícios:** Após cada vídeo, procure exercícios relacionados

Boa sorte em seus estudos! 🚀
