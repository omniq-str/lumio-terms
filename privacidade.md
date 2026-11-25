# POLÍTICA DE PRIVACIDADE — LUMIO AI

**Última atualização:** 24 de novembro de 2026

Esta Política de Privacidade ("Política") descreve de forma transparente como o aplicativo Android **Lumio AI** ("Aplicativo" ou "Serviço") coleta, utiliza, armazena, compartilha e protege os dados pessoais de seus usuários ("Usuário" ou "você").

O Lumio AI é disponibilizado e operado por **Leandro Venturini Azevedo**, pessoa física, desenvolvedor independente atuando sob o nome de publicação particular **Omniq** (não constituído como pessoa jurídica até a presente data), domiciliado no município de **Carmo do Rio Claro, Estado de Minas Gerais, Brasil**, na qualidade de **Controlador** dos dados tratados pelo Aplicativo ("Desenvolvedor", "nós" ou "nosso"). Por razões de segurança pessoal, documentos civis completos do titular pessoa física não são exibidos publicamente nesta página, mas serão disponibilizados mediante solicitação legítima, comprovação de interesse jurídico ou requisição de autoridade competente pelo canal da Cláusula 13.

O Lumio AI pertence à categoria de **Estilo de Vida e Bem-Estar Geral**, sendo destinado à conversação interativa com personagens virtuais de inteligência artificial ("Lumis"), reflexão pessoal, organização de ideias e autoconhecimento cotidiano. **O Aplicativo NÃO é um serviço de saúde, médico, psicológico ou clínico.**

Esta Política complementa os nossos [**Termos de Uso**](termos.md) e deve ser lida em conjunto com eles. O idioma original de redação deste documento é o **Português do Brasil (`pt-BR`)**; em caso de conflito com eventual versão traduzida, prevalecerá a versão original em `pt-BR`, salvo disposição legal imperativa local em sentido contrário.

---

## 1. DADOS QUE COLETAMOS E TRATAMOS (E DADOS QUE NÃO COLETAMOS)

### 1.1. Dados fornecidos diretamente por você
* **Acesso e Autenticação da Conta:**
  * Caso utilize o modo **"Entrar sem uma conta"**, o Aplicativo cria uma **sessão técnica anônima autenticada** (com identificador único aleatório de usuário — UID) no nosso provedor de backend (**Supabase Auth**), sem exigir e-mail ou nome de login.
  * Caso utilize o **Login com Google (*Google Sign-In*)** — necessário para contratar assinaturas Pro ou pacotes de mensagens —, recebemos os dados básicos de autenticação fornecidos pelo Google (como identificador da conta Google, endereço de e-mail e informações básicas de perfil associadas). **O Aplicativo não utiliza sistema próprio de cadastro com usuário e senha.**
* **Dados Iniciais de Perfil e Personalização:** Nome ou apelido de preferência, **data de nascimento**, gênero selecionado e idioma preferido da interface. **Atenção à minimização:** a data de nascimento é armazenada exclusivamente de forma cifrada no seu dispositivo para verificação de maioridade (18+) e cálculo da idade numérica — **a data de nascimento completa NÃO é enviada ao provedor de inteligência artificial**, que recebe apenas a idade calculada quando necessária à personalização da conversa.
* **Conteúdo das Conversas e Organização Local:** Mensagens enviadas por você e respostas geradas pelos Lumis, títulos de conversas e marcações de mensagens favoritadas (armazenadas localmente no aparelho).
* **Ficha Pessoal (recurso Pro opcional):** 40 respostas numéricas em escala de 0 a 4 sobre hábitos cotidianos, autopercepção e estilo de vida, 1 a 4 objetivos pessoais selecionados, e os respectivos resultados gerados pela IA (relatório reflexivo exibido a você e resumo interno de personalização para os Lumis).
* **Denúncias de Mensagens e Feedback Geral:** Quando você opta por reportar uma resposta de um Lumi ou enviar um feedback nas Configurações, coletamos o motivo selecionado, eventuais detalhes digitados por você (até 450 caracteres na denúncia ou 1.000 caracteres no feedback), o trecho limitado da mensagem reportada (até 2.000 caracteres), o idioma ativo e um identificador pseudônimo derivado do seu UID.
* **Entrada por Voz (Permissão opcional `RECORD_AUDIO`) e Leitura em Áudio (TTS):** Quando você toca no ícone de microfone para ditar uma mensagem, o áudio captado é encaminhado exclusivamente ao serviço de reconhecimento de voz nativo ou configurado no seu dispositivo Android (`SpeechRecognizer`), sujeito às políticas do respectivo provedor do sistema. **O Lumio AI não grava, não armazena e não envia arquivos de áudio para servidores próprios ou de IA.** O recurso de ouvir mensagens utiliza o sintetizador de voz local (*Text-to-Speech*) do próprio Android.
* **Bloqueio Local por PIN e Biometria (Permissão opcional `USE_BIOMETRIC`):** Caso você ative o bloqueio de tela do Aplicativo, o PIN de 4 dígitos é derivado localmente (PBKDF2-HMAC-SHA256) e verificado apenas no seu aparelho — nunca é transmitido ou acessível ao Desenvolvedor. O desbloqueio biométrico opcional utiliza exclusivamente a interface segura do sistema Android (`BiometricPrompt` + `CryptoObject` no Android Keystore); **o Lumio AI não coleta, não lê e não armazena impressões digitais ou quaisquer templates biométricos.**

### 1.2. Dados gerados ou coletados automaticamente
* **Memória Persistente Local (Planos Free e Pro):** A partir do que você compartilha livremente nas conversas, o Aplicativo gera periodicamente resumos contextuais locais da conversa e um perfil evolutivo local por Lumi, armazenados de forma cifrada no aparelho para manter a continuidade dos diálogos. Você pode apagar essa memória a qualquer momento em **Configurações → Reiniciar memória**.
* **Sinal Pseudônimo Antiabuso do Dispositivo:** Geramos no aparelho um código criptográfico irreversível (**hash SHA-256**) derivado do identificador interno da instalação do Android (`ANDROID_ID`, ou de um UUID aleatório local caso indisponível). Esse hash não contém identificadores de publicidade e é utilizado estritamente no servidor para: (i) controlar a cota diária do plano gratuito (12 mensagens no primeiro dia de acesso do dispositivo e 10 mensagens/dia nos dias seguintes, com teto de 5 isenções SOS/dia UTC); (ii) controlar o intervalo mínimo de 15 dias da Ficha Pessoal; (iii) prevenir fraudes e contornos de cota por recriação repetida de sessões; e (iv) confirmar recibos de conclusão da exclusão de dados.
* **Sinal Pseudônimo de Rede (Endereço IP):** Durante as requisições autenticadas às nossas funções de servidor, seu endereço IP é recebido transitoriamente pela borda da infraestrutura de rede para roteamento HTTPS/TLS e imediatamente convertido em um **código criptográfico HMAC-SHA256** para proteção contra abuso e *rate limiting*. **O endereço IP em claro não é gravado nas tabelas operacionais do aplicativo**, e o código HMAC é eliminado automaticamente em até **30 dias**.
* **Metadados Operacionais de Uso e Cotas:** Contadores diários de uso (incluindo controle da cota Free e do teto operacional de até 500 mensagens/dia no Pro), reservas idempotentes de requisições e histórico de recebimento das respostas para evitar cobrança dupla de cota em caso de queda de conexão.
* **Detecção Local de País (Painel SOS) e Integridade do Aparelho:** Para exibir os contatos públicos de apoio correspondentes ao seu país quando o painel SOS é acionado, o Aplicativo consulta **exclusivamente no dispositivo** o código ISO do país da rede celular/SIM ou a região configurada no Android — sem acessar GPS e sem transmitir sua localização ao servidor. O Aplicativo também executa verificação local básica de indicadores de acesso *root* sem consultar ou listar os aplicativos instalados no aparelho.

### 1.3. Informações íntimas ou sensíveis inseridas voluntariamente
O Lumio AI é uma ferramenta de estilo de vida e reflexão que **não solicita nem exige informações médicas, prontuários clínicos ou diagnósticos**. Entretanto, por se tratar de um diálogo aberto e de um questionário reflexivo voluntário, você pode eventualmente decidir escrever conteúdos íntimos que, sob determinadas legislações (como LGPD ou GDPR), sejam classificados como **dados pessoais sensíveis** ou **categorias especiais de dados**.
* **Recomendação importante:** Recomendamos que você **não** insira informações médicas/clínicas sigilosas, documentos oficiais, dados bancários ou informações identificáveis de terceiros.
* **Garantia de finalidade:** Eventuais informações sensíveis inseridas voluntariamente por você são tratadas exclusivamente mediante sua escolha ativa e consentimento específico para entregar a funcionalidade solicitada (gerar a resposta na conversa, o relatório ou a personalização do Lumi) e **jamais são utilizadas para publicidade direcionada, pontuação de crédito, decisões de emprego, seguros ou divulgação pública**.

### 1.4. Dados que NÃO coletamos
O Lumio AI **NÃO coleta**:
* Localização geográfica precisa (GPS/Wi-Fi/Bluetooth);
* Lista de contatos, agenda, registros de chamadas ou SMS;
* Fotos, vídeos, câmera ou arquivos da galeria;
* Arquivos de áudio de gravações de voz;
* Dados biométricos;
* Dados de pagamento, número de cartão de crédito ou contas bancárias (processados exclusivamente pelo Google Play Billing);
* Identificadores de publicidade (*Advertising ID* / AAID);
* Listagem de aplicativos instalados no aparelho;
* Dados de telemetria comportamental, publicidade ou *crash reporting* por SDKs de terceiros (na versão atual).

---

## 2. FINALIDADES DO TRATAMENTO

Utilizamos os dados descritos na Cláusula 1 exclusivamente para:
* Operar o chat interativo e gerar respostas dos Lumis e relatórios da Ficha Pessoal;
* Personalizar a continuidade das conversas usando seu perfil local, Memória Persistente e dossiê (quando aplicável);
* Autenticar e manter a segurança de sua sessão e conta;
* Validar direitos de assinatura, pacotes de mensagens e compras via **Google Play Billing**;
* Exibir contatos públicos adequados ao seu país no recurso informativo SOS e proteger o aparelho localmente via PIN/biometria quando ativados;
* Receber e analisar denúncias de respostas inadequadas e feedbacks enviados por você, aprimorando filtros de segurança;
* Aplicar cotas do plano gratuito, limite operacional de uso razoável (até 500 mensagens/dia no Pro), intervalo de 15 dias da Ficha Pessoal e prevenir fraudes, scripts ou abusos;
* Entregar lembretes por notificações exclusivamente locais quando autorizadas por você (Cláusula 11);
* Cumprir obrigações legais, regulatórias e requisições válidas de autoridades competentes.

**Não vendemos seus dados pessoais e não exibimos publicidade de terceiros.**

---

## 3. BASES LEGAIS DO TRATAMENTO (LGPD E GDPR)

Conforme a legislação aplicável (incluindo LGPD no Brasil e GDPR/UK GDPR na Europa/Reino Unido), cada atividade de tratamento apoia-se em uma base legal específica:

| Finalidade / Categoria de Dados | Base Legal (LGPD) | Base Legal (GDPR / UK GDPR) |
|---|---|---|
| Criação de sessão/conta, envio de mensagens para geração de resposta, perfil básico de conversa e validação de compras/assinaturas | **Execução de contrato** (art. 7º, V) | **Execução de contrato** (art. 6(1)(b)) |
| Envio voluntário da Ficha Pessoal, ativação da entrada por voz, notificações locais opcionais e eventual tratamento de dados sensíveis inseridos livremente pelo Usuário | **Consentimento específico e em destaque** (art. 7º, I e art. 11, I) | **Consentimento explícito** (art. 6(1)(a) e art. 9(2)(a)) |
| Controles antiabuso e antifraude (hash do dispositivo, HMAC de rede, prevenção de múltiplas contas, limites técnicos, análise de denúncias/moderação) | **Legítimo interesse** / prevenção à fraude (art. 7º, IX e art. 11, II, 'g' quando aplicável) | **Interesse legítimo** (art. 6(1)(f)) na segurança e integridade do Serviço |
| Cumprimento de obrigações fiscais, legais e resposta a ordens judiciais/administrativas | **Cumprimento de obrigação legal ou regulatória** (art. 7º, II) | **Obrigação legal** (art. 6(1)(c)) |

**Fornecimento Obrigatório vs. Opcional (GDPR art. 13(2)(e)):** Nome/apelido, data de nascimento (verificação de maioridade 18+), seleção de gênero/idioma e aceite dos termos são necessários para iniciar o Serviço; sem eles não é possível operar o Aplicativo. Já Login com Google (para modo gratuito), Ficha Pessoal, microfone, notificações locais, bloqueio por PIN/biometria, denúncias e feedbacks são **opcionais** — a recusa em fornecê-los apenas impede o uso do respectivo recurso adicional (ou, no caso do Login Google, a aquisição de planos pagos).

---

## 4. COMPARTILHAMENTO DE DADOS COM TERCEIROS E SUBOPERADORES

Não vendemos nem alugamos seus dados. Compartilhamos dados apenas com categorias estritas de provedores técnicos indispensáveis à operação do Serviço:

### 4.1. Provedor(es) Terceirizado(s) de Infraestrutura de Inteligência Artificial Generativa (LLM)
Para gerar as respostas dos Lumis, resumos de memória e resultados da Ficha Pessoal, o conteúdo das mensagens enviadas no contexto da requisição — juntamente com o nome/apelido, idade numérica calculada (nunca a data de nascimento), gênero, idioma, objetivos e resumos/dossiê quando aplicáveis — é transmitido de forma cifrada (**HTTPS/TLS**) a um provedor terceirizado de infraestrutura de modelos de linguagem selecionado a critério do Desenvolvedor.
* Esse envio ocorre estritamente para processar sua solicitação e produzir o texto de resposta em tempo real.
* O tratamento pelo provedor terceirizado submete-se às configurações técnicas de API e aos respectivos termos contratuais do fornecedor, cujos servidores podem operar fora do país de residência do Usuário. Sempre que disponibilizado pelo fornecedor, adotamos configurações voltadas à minimização de retenção e proteção dos dados; contudo, como não controlamos diretamente a infraestrutura interna de terceiros, reiteramos a orientação para que não insira dados clínicos sigilosos ou segredos confidenciais nas mensagens.
* Informações detalhadas sobre as categorias de destinatários e, quando exigido por lei aplicável, sobre os suboperadores vigentes podem ser solicitadas pelo canal da Cláusula 13.

### 4.2. Provedor de Backend, Autenticação e Banco de Dados — Supabase
Utilizamos a infraestrutura do **Supabase** (hospedada em nuvem nos Estados Unidos) para autenticação de sessões (anônimas e Google), validação de acesso às funções do servidor (*Edge Functions*), controle de cotas/assinaturas, armazenamento do registro antiabuso de dispositivo, cache temporário cifrado de recuperação de respostas e snapshot cifrado da última Ficha Pessoal. **O Supabase não armazena seu histórico completo de conversas de chat.**

### 4.3. Provedor de E-mail Transacional — Resend
Utilizamos o serviço **Resend** exclusivamente para encaminhar ao endereço da equipe do Lumio AI as denúncias de mensagens e os feedbacks enviados voluntariamente por você no Aplicativo, acompanhados de identificador pseudônimo e idioma.

### 4.4. Google (Google Play Billing, Google Sign-In e Serviços do Sistema Android)
* **Google Play Billing:** processa pagamentos, assinaturas, renovações e reembolsos, regido pela Política de Privacidade do Google. Não temos acesso aos seus dados financeiros.
* **Google Sign-In:** quando você opta por entrar com sua Conta Google, a autenticação é intermediada pelos serviços do Google.
* **Reconhecimento de Voz e Áudio do Sistema:** quando você aciona voluntariamente o ditado por voz (`RECORD_AUDIO`) ou leitura em áudio, o processamento é executado pelo motor de voz configurado no sistema Android (como o Serviço de Voz do Google ou do fabricante do aparelho).

### 4.5. Hospedagem de Documentos Estáticos — GitHub Pages
Os documentos legais exibidos dentro do Aplicativo (em WebView isolado sem JavaScript, sem cookies e sem armazenamento persistente) e a página externa de apoio SOS são servidos via **GitHub Pages**, o qual recebe apenas metadados técnicos padrão de conexão HTTPS (como endereço IP de origem e cabeçalho *User-Agent*).

### 4.6. Autoridades Públicas, Formalização e Sucessão
Podemos divulgar informações estritamente necessárias para cumprir obrigação legal, decisão judicial ou requisição legítima de autoridade competente, bem como para proteger direitos, segurança ou prevenir fraudes. Em caso de futura formalização do Desenvolvedor como pessoa jurídica, transferência de titularidade do Aplicativo ou operação societária, os dados associados poderão ser transferidos com preservação integral das garantias desta Política e aviso prévio aos usuários.

---

## 5. TRANSFERÊNCIA INTERNACIONAL DE DADOS

Os provedores de infraestrutura de nuvem, e-mail transacional e inteligência artificial referidos na Cláusula 4 operam servidores localizados fora do país de residência do Usuário — incluindo nos **Estados Unidos** e em outras jurisdições onde operem os respectivos provedores técnicos.

Adotamos medidas técnicas e contratuais proporcionais para proteger esses fluxos transfronteiriços, incluindo: (i) criptografia obrigatória em trânsito (**HTTPS/TLS**); (ii) minimização de dados (remoção de data de nascimento nas chamadas de IA, pseudonimização de identificadores e uso de HMAC para sinais de rede); (iii) cifragem forte em repouso no servidor (**AES-256-GCM** com chaves em cofre seguro *Vault*); e (iv) celebração/aceite de instrumentos contratuais de proteção de dados oferecidos pelos provedores quando aplicáveis.

As transferências internacionais ocorrem nos termos dos mecanismos previstos na **LGPD (art. 33 e Resolução CD/ANPD nº 19/2024)**, no **GDPR / UK GDPR (Capítulo V)** e demais legislações aplicáveis ao país do Usuário, sendo certo que você pode obter informações adicionais ou encerrar o tratamento excluindo sua conta a qualquer momento.

---

## 6. SEGURANÇA DOS DADOS E ARMAZENAMENTO

Implementamos salvaguardas técnicas e administrativas em camadas:
* **No seu dispositivo:** Campos sensíveis armazenados no banco local (Room — mensagens, títulos, resumos, dossiês e histórico de relatórios), preferências pessoais (DataStore) e sessão autenticada são cifrados individualmente com **AES-256-GCM** usando chaves geradas e protegidas no **Android Keystore** do aparelho. O Aplicativo bloqueia backups automáticos em nuvem do Android e transferências entre dispositivos (`allowBackup="false"` e regras explícitas de exclusão), bloqueia capturas de tela/prévia em aplicativos recentes (`FLAG_SECURE` no primeiro frame, quando o PIN está ativo e em Android 9–12), marca conteúdo copiado como sensível na área de transferência (`EXTRA_IS_SENSITIVE`) e não permite tráfego de rede sem criptografia (`usesCleartextTraffic="false"`).
* **Em trânsito:** Todas as comunicações entre o Aplicativo e nossos servidores e documentos ocorrem exclusivamente sobre **HTTPS/TLS** válido (com cancelamento imediato no WebView diante de erro de certificado SSL).
* **No backend:** Chaves de API dos provedores de IA e segredos privilegiados residem exclusivamente no servidor (nunca no aplicativo); o banco remoto aplica *Row Level Security* (RLS), validação estrita de tokens JWT em cada chamada, HMAC de rede com segredo isolado e cifragem AES-256-GCM com chave no Vault para o snapshot da última Ficha Pessoal e cache temporário de recuperação.

Nenhum sistema digital é 100% invulnerável. Caso ocorra incidente de segurança relevante que possa acarretar risco ou dano relevante aos titulares, adotaremos as medidas de contenção cabíveis e realizaremos as notificações exigidas às autoridades e aos usuários afetados conforme a legislação aplicável.

---

## 7. RETENÇÃO, CONTROLE DE MEMÓRIA E EXCLUSÃO DE DADOS

### 7.1. Prazos de Retenção por Categoria de Dados

| Categoria de Dados | Onde Fica Armazenada | Prazo de Retenção |
|---|---|---|
| Conversas, histórico, favoritos, perfil inicial (nome, nascimento, gênero), Memória Persistente local e histórico de relatórios da Ficha Pessoal | Exclusivamente no dispositivo (cifrado) | Enquanto o Aplicativo permanecer instalado, até você apagar conversas, usar **Reiniciar memória**, usar **Excluir todos os dados** ou desinstalar/limpar dados do App. |
| Cache temporário de recuperação de respostas (`ai_recovery`) | Servidor Supabase (cifrado) | Removido imediatamente após confirmação de entrega ao dispositivo (`ack`) ou expirado automaticamente em **1 dia** (mensagens/resumos) ou **15 dias** (Ficha Pessoal). |
| Snapshot cifrado da última Ficha Pessoal (`personal_data_state`) | Servidor Supabase (cifrado via Vault) | Mantido enquanto a conta estiver ativa (para comparações evolutivas e restauração), até que você acione **Reiniciar memória (Ficha Pessoal)** ou **Excluir todos os dados**. |
| Metadados operacionais e antiabuso (`network_hash` HMAC, reservas, contadores diários, limites de reporte e isenções SOS) | Servidor Supabase | Eliminados automaticamente por rotina programada (`pg_cron`) em até **30 dias**. |
| Registro mínimo antiabuso de dispositivo (`device_tracking`: hash SHA-256 do dispositivo, contadores de uso/cooldown e hash do recibo de exclusão, **sem conteúdo de conversas e sem UID da conta**) | Servidor Supabase | Mantido enquanto necessário ao interesse legítimo de prevenir fraude, burla de cota gratuita, evasão do intervalo de 15 dias da Ficha Pessoal e confirmação de exclusão. |
| Denúncias de mensagens e feedbacks enviados | Caixa de suporte via Resend | Mantidos apenas pelo prazo necessário para análise de moderação, melhoria de segurança ou cumprimento de obrigação legal. |

### 7.2. Seus Mecanismos Diretos de Exclusão (Dentro e Fora do App)
1. **Limpeza Seletiva de Memória (no App):** Em **Configurações → Reiniciar memória**, você pode apagar seletivamente a **Memória Persistente** das conversas (Free e Pro) e/ou os dados e snapshot da **Ficha Pessoal** usados pelos Lumis (Pro), mantendo suas conversas locais anteriores intactas (e preservando o intervalo técnico de 15 dias entre fichas).
2. **Exclusão Completa Dentro do App:** Em **Configurações → Excluir todos os dados**, o Aplicativo executa exclusão imediata e irreversível de sua conta de autenticação no Supabase, registros vinculados em cascata, snapshot cifrado, banco local Room, preferências DataStore, caches, armazenamento do WebView, área de transferência gerada pelo app e chaves do Android Keystore (preservando apenas o registro técnico antiabuso de dispositivo sem dados pessoais de conteúdo e eventuais backups automáticos de infraestrutura pelo seu ciclo técnico de rotação).
3. **Exclusão Fora do App (Web / Pós-Desinstalação — Google Play Account Deletion):** Caso já tenha desinstalado o Aplicativo e possua conta vinculada via **Google Sign-In**, você pode solicitar a exclusão definitiva de sua conta e dos dados remotos associados enviando um e-mail para **`suporte.lumioai@gmail.com`** com o assunto **"Exclusão de Conta e Dados — Lumio AI"**, a partir do mesmo endereço de e-mail da Conta Google utilizada no Aplicativo (ou informando dados suficientes para validar sua titularidade). A exclusão será processada com a maior brevidade possível dentro dos prazos legais aplicáveis.
   * *Nota sobre acesso anônimo sem Login Google:* Se você utilizou exclusivamente o modo "Entrar sem uma conta" (sem vincular conta Google) e desinstalou o Aplicativo, todos os dados locais foram apagados pela desinstalação e não é tecnicamente possível identificar você sem o dispositivo/sessão original, sendo os metadados operacionais purgados em até 30 dias.

### 7.3. Encerramento ou Downgrade do Plano Pro
Quando uma assinatura Pro é cancelada ou expira, **não apagamos automaticamente** suas conversas nem seus relatórios locais da Ficha Pessoal: conversas com Lumis Pro passam para o modo **somente leitura** no aparelho até eventual renovação, enquanto o histórico local permanece sob seu controle.

---

## 8. DIREITOS DO TITULAR E ANEXOS REGIONAIS

Independentemente da sua localidade, respeitamos e facilitamos seus direitos de privacidade. Sujeito às condições da lei aplicável ao seu país, você pode solicitar pelo e-mail **`suporte.lumioai@gmail.com`**:
* Confirmação da existência de tratamento e acesso aos dados pessoais mantidos em nossos servidores;
* Correção ou atualização de dados incompletos, inexatos ou desatualizados (observado que dados estritamente locais podem ser editados ou removidos diretamente no aparelho);
* Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;
* Portabilidade dos dados aplicáveis, quando tecnicamente exigida por lei;
* Informação sobre entidades públicas e privadas com as quais houve compartilhamento;
* **Revogação do consentimento** a qualquer tempo (incluindo mediante reinício de memória, desativação de permissões no Android ou exclusão completa da conta);
* Oposição a tratamentos fundamentados em interesse legítimo, ressalvados motivos legítimos imperativos como prevenção a fraudes.

Para sua segurança, poderemos solicitar confirmação razoável de identidade antes de atender a pedidos que envolvam dados remotos vinculados à conta.

### 8.1. Brasil — LGPD (Lei nº 13.709/2018)
Se você reside no Brasil, aplicam-se integralmente os direitos previstos no art. 18 da LGPD. Responderemos às solicitações nos prazos legais regulamentares (e em até 15 dias nos casos de declaração completa prevista no art. 19, II). Você também tem o direito de **peticionar perante a Autoridade Nacional de Proteção de Dados (ANPD)** caso entenda que seus direitos não foram devidamente atendidos.

### 8.2. União Europeia, EEE e Reino Unido — GDPR, UK GDPR e EU AI Act
Se você está localizado no Espaço Econômico Europeu ou no Reino Unido:
* **Transparência de IA (Art. 50 do EU AI Act):** Confirmamos que todas as interações com os Lumis ocorrem com um sistema de inteligência artificial generativa (nunca com pessoas humanas) e que a personalização contextual (memória evolutiva / Ficha Pessoal) utiliza processamento automatizado exclusivamente para adaptar as respostas dentro do Aplicativo, **sem produzir decisões automatizadas com efeitos jurídicos ou igualmente significativos** nos termos do Art. 22 do GDPR.
* **Prazo e Autoridade de Controle:** Atenderemos às suas solicitações sem demora injustificada e, em regra, no prazo máximo de **1 (um) mês** (prorrogável conforme Art. 12(3) do GDPR). Você possui o direito de **apresentar reclamação perante a Autoridade de Proteção de Dados local** do seu Estado-Membro na UE ou perante o **Information Commissioner's Office (ICO)** no Reino Unido.

### 8.3. Estados Unidos — CCPA/CPRA e Leis Estaduais Aplicáveis
Se você reside na Califórnia ou em outro estado norte-americano com legislação de privacidade abrangente:
* **Categorias Coletadas (últimos 12 meses):** Identificadores técnicos/de conta (UID anônimo, dados básicos de login Google quando usado, hash do dispositivo, HMAC de rede), conteúdo gerado pelo usuário (mensagens, objetivos, feedbacks/denúncias), informações demográficas voluntárias (idade calculada/gênero/idioma) e preferências de personalização.
* **Não Venda e Não Compartilhamento (*Do Not Sell or Share*):** **Não vendemos** seus dados pessoais nem os **compartilhamos** para publicidade comportamental entre contextos (*cross-context behavioral advertising*).
* **Direitos Estaduais:** Você tem o direito de solicitar acesso/conhecimento, correção, exclusão, **limitação do uso e divulgação de informações pessoais sensíveis (*Limit the Use of My Sensitive Personal Information*)** ao estritamente necessário para prestar o Serviço solicitado, bem como o **direito à não discriminação** por exercer seus direitos. Solicitações podem ser feitas por você ou por agente autorizado devidamente comprovado pelo canal da Cláusula 13.

### 8.4. Demais Jurisdições (Canadá, América Latina e Ásia-Pacífico)
Em países como Canadá (PIPEDA e legislações provinciais), Reino Unido, Suíça, países da América Latina, Japão (APPI), Coreia do Sul (PIPA), Índia (DPDP Act), Indonésia (Lei PDP) e Vietnã, respeitamos os direitos obrigatórios previstos na legislação local aplicável ao titular e disponibilizamos esclarecimentos específicos sobre transferências internacionais e suboperadores mediante solicitação pelo e-mail de privacidade, observada a elegibilidade territorial definida na Cláusula 1.5 dos Termos de Uso.

---

## 9. CRIANÇAS E ADOLESCENTES (PROIBIÇÃO A MENORES DE 18 ANOS)

O Lumio AI é destinado **exclusivamente a maiores de 18 anos** (Cláusula 1 dos Termos de Uso). Não direcionamos o Aplicativo a crianças ou adolescentes e não coletamos intencionalmente dados pessoais de menores de idade, em conformidade com o Estatuto Digital da Criança e do Adolescente (Lei nº 15.211/2025 no Brasil), COPPA (EUA), GDPR e leis equivalentes. Caso pais, responsáveis ou terceiros identifiquem que um menor de 18 anos forneceu dados ao Aplicativo, pedimos que nos notifiquem imediatamente em **`suporte.lumioai@gmail.com`** para que procedamos ao encerramento sumário e à eliminação dos dados associados.

---

## 10. BIBLIOTECAS DE TERCEIROS (SDKs) E DIAGNÓSTICO

Na versão atual do Aplicativo, **não integramos SDKs de publicidade, analytics comportamental ou *crash reporting* de terceiros**. O Lumio AI utiliza apenas bibliotecas técnicas essenciais à operação segura e ao funcionamento nativo (como cliente Supabase, Ktor, Google Play Billing Library, AndroidX Room, DataStore e Biometric), mantendo total aderência ao formulário *Data Safety* do Google Play Console. Caso bibliotecas de diagnóstico técnico venham a ser integradas em versões futuras, esta Política e a declaração da loja serão atualizadas previamente.

---

## 11. NOTIFICAÇÕES LOCAIS

O Aplicativo **não utiliza serviços de notificação push remota (como Firebase Cloud Messaging) e não coleta tokens de notificação push**.

Caso você conceda permissão de notificações no dispositivo (`POST_NOTIFICATIONS`) e mantenha a opção ativada em Configurações, o Lumio AI agenda **notificações exclusivamente locais no aparelho** (via `JobScheduler` / `AlarmManager`), para até quatro situações:
1. Aviso de renovação dos créditos gratuitos da Yani após esgotamento no dia anterior (mediante consulta pontual de saldo na sessão autenticada);
2. Aviso quando um pacote de mensagens avulsas estiver próximo do fim (5 ou menos mensagens restantes);
3. Até 3 lembretes opcionais de retorno por inatividade (após 3, 6 e 14 dias sem envio de mensagens), que podem exibir localmente o seu nome configurado no aparelho;
4. Aviso quando o intervalo de 15 dias para nova Ficha Pessoal estiver concluído (exclusivo para assinantes Pro).

Você pode desativar essas notificações a qualquer momento nas Configurações do Aplicativo ou nas configurações do sistema Android.

---

## 12. ALTERAÇÕES A ESTA POLÍTICA

Podemos atualizar esta Política periodicamente para refletir aprimoramentos de segurança, ajustes técnicos no Aplicativo ou mudanças legislativas. A data da última revisão constará sempre no topo do documento, e alterações significativas serão destacadas dentro do Aplicativo. Quando qualquer modificação envolver novas finalidades incompatíveis com o consentimento anterior ou exigir nova autorização expressa por lei (especialmente envolvendo dados pessoais sensíveis), solicitaremos seu novo consentimento destacado ou ofereceremos a opção de encerrar e excluir sua conta antes que as alterações produzam efeitos.

---

## 13. CONTATO E ENCARREGADO PELO TRATAMENTO DE DADOS (PRIVACIDADE / DPO)

Para exercer qualquer direito previsto nesta Política, solicitar informações sobre transferências internacionais ou suboperadores, requerer exclusão de conta fora do Aplicativo ou enviar dúvidas sobre privacidade:

* **Controlador:** Leandro Venturini Azevedo (nome de publicação particular: **Omniq** — desenvolvedor independente, pessoa física)
* **Domicílio:** Carmo do Rio Claro – MG, Brasil
* **Canal Oficial de Privacidade / Encarregado (LGPD) / Suporte:** `suporte.lumioai@gmail.com`

O próprio titular atua como ponto de contato e Encarregado pelo tratamento de dados pessoais, comprometendo-se a designar e divulgar formalmente um Encarregado/DPO ou representante local adicional sempre que exigido pela legislação aplicável.
