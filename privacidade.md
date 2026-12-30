# POLÍTICA DE PRIVACIDADE — LUMIO AI

**Última atualização:** 30 de dezembro de 2026

Esta Política de Privacidade ("Política") descreve de forma transparente como o aplicativo Android **Lumio AI** ("Lumio AI", "Lumio", "Aplicativo" ou "Serviço") coleta, utiliza, armazena, sincroniza, compartilha e protege os dados pessoais de seus usuários ("Usuário" ou "você").

Esta Política complementa os nossos **Termos de Uso** e deve ser lida em conjunto com eles. Ambos os documentos estão disponíveis no fluxo inicial de acesso, nas Configurações do Aplicativo e nos endereços públicos hospedados pelo Serviço (`https://omniq-str.github.io/lumio-terms/`). O idioma original de redação deste documento é o **Português do Brasil (`pt-BR`)**; em caso de conflito com eventual versão traduzida, prevalecerá a versão original em `pt-BR`, salvo disposição legal imperativa local em sentido contrário.

---

## 1. DADOS QUE COLETAMOS E TRATAMOS (E DADOS QUE NÃO COLETAMOS)

### 1.1. Dados fornecidos diretamente por você
* **Acesso e Autenticação da Conta:**
  * Caso utilize o modo **"Entrar sem uma conta"**, o Aplicativo cria uma **sessão técnica anônima autenticada** (com identificador único aleatório de usuário — UID) no nosso provedor de backend (**Supabase Auth**), sem exigir e-mail ou nome de login. Essa modalidade é limitada a **1 (um) dispositivo**, mantém seu perfil e conversas apenas no aparelho (sem sincronização em nuvem) e está sujeita à eliminação automática após **30 (trinta) dias** consecutivos de inatividade sem assinatura Pro ativa.
  * Caso utilize o **Login com Google ("Fazer login com o Google")** — obrigatório para contratar assinaturas Pro ou pacotes de mensagens e habilitador da sincronização multi-dispositivo —, recebemos os dados básicos de autenticação fornecidos pelo Google (como identificador da conta Google, endereço de e-mail e informações básicas de perfil associadas). **O Aplicativo não utiliza sistema próprio de cadastro com usuário e senha.**
* **Dados Iniciais de Perfil e Personalização:** Nome ou apelido de preferência, **data de nascimento**, gênero selecionado, idioma preferido da interface e Lumi selecionado.
  * **Minimização e armazenamento:** No modo **"Entrar sem uma conta"**, a data de nascimento é armazenada exclusivamente de forma cifrada no seu dispositivo. Quando você utiliza o **Login com Google**, seu perfil inicial (incluindo nome/apelido, data de nascimento, gênero, Lumi selecionado e referência à última conversa aberta) também é sincronizado de forma cifrada (**AES-256-GCM** com subchave exclusiva por usuário derivada via **HKDF-SHA-256** a partir de chave dedicada em cofre *Vault*) nos servidores do Supabase para permitir restauração e uso contínuo entre seus aparelhos. **Em nenhuma hipótese a sua data de nascimento completa é enviada ao provedor de inteligência artificial**, que recebe apenas a idade numérica calculada quando necessária à personalização da conversa.
* **Conteúdo das Conversas e Organização:** Mensagens enviadas por você e respostas geradas pelos Lumis, títulos de conversas, resumos contextuais e marcações de mensagens favoritadas. No modo anônimo, esses dados permanecem cifrados **exclusivamente no dispositivo**. Em contas vinculadas ao **Login com Google**, eles também são **sincronizados de forma cifrada em nuvem** no Supabase (sujeitos aos limites técnicos de até 1.000 conversas ativas, 50.000 mensagens ativas e 50 MB de volume total cifrado por conta).
* **Ficha Pessoal (recurso Pro opcional integrado):** 40 respostas numéricas em escala de 0 a 4 sobre hábitos cotidianos, percepções de estilo de vida, organização da rotina e metas pessoais de autoconhecimento e bem-estar geral, 1 a 4 objetivos pessoais selecionados e os respectivos resultados gerados pela IA (relatório reflexivo exibido a você e resumo/dossiê interno de personalização para os Lumis). O histórico de relatórios gerados fica cifrado no aparelho e sincronizado de forma cifrada em nuvem na Conta Google (até 200 relatórios ativos por conta); um snapshot cifrado da última ficha fica armazenado no servidor (via *Vault*) para comparações evolutivas e restauração; e eventuais respostas parciais em preenchimento são mantidas como rascunho cifrado exclusivamente no aparelho até o envio ou exclusão.
* **Denúncias de Mensagens e Feedback Geral:** Quando você opta por reportar uma resposta de um Lumi ou enviar um feedback nas Configurações, coletamos o motivo selecionado, eventuais detalhes digitados por você (até 450 caracteres na denúncia; até 1.000 caracteres na interface do feedback, com limite técnico de até 2.000 caracteres no servidor), o trecho limitado da mensagem reportada (até 2.000 caracteres), o idioma ativo e um identificador pseudônimo derivado do seu UID.
* **Entrada por Voz (Permissão opcional `RECORD_AUDIO`) e Leitura em Áudio (TTS):** Quando você toca no ícone de microfone para ditar uma mensagem, o Aplicativo prioriza no **Android 12 ou superior** o reconhecimento de voz local no próprio aparelho (*on-device*) quando disponível no dispositivo, recorrendo apenas como alternativa ao serviço de reconhecimento de voz configurado no sistema Android (`SpeechRecognizer`), sujeito às políticas do respectivo provedor do sistema. **O Lumio AI não grava, não armazena e não envia arquivos de áudio para servidores próprios ou de IA.** O recurso de ouvir mensagens utiliza o sintetizador de voz local (*Text-to-Speech*) do próprio Android.
* **Bloqueio Local por PIN e Biometria (Permissão opcional `USE_BIOMETRIC`):** Caso você ative o bloqueio de tela do Aplicativo, o PIN de 4 dígitos é derivado localmente (PBKDF2-HMAC-SHA256) e verificado apenas no seu aparelho — nunca é transmitido, sincronizado em nuvem ou acessível ao Desenvolvedor, sendo removido do dispositivo ao desconectar ou trocar de conta. O desbloqueio biométrico opcional utiliza exclusivamente a interface segura do sistema Android (`BiometricPrompt` + `CryptoObject` no Android Keystore); **o Lumio AI não coleta, não lê e não armazena impressões digitais ou quaisquer templates biométricos.**

### 1.2. Dados gerados ou coletados automaticamente
* **Memória Persistente (Planos Free e Pro):** A partir do que você compartilha livremente nas conversas, o Aplicativo gera periodicamente resumos contextuais da conversa e um perfil evolutivo por Lumi para manter a continuidade dos diálogos. Esses dados ficam armazenados de forma cifrada no aparelho e, em Contas Google, também são sincronizados de forma cifrada em nuvem, sendo eventuais limpezas propagadas entre aparelhos via registros técnicos de exclusão (*tombstones*). Você pode apagar essa memória a qualquer momento em **Configurações → Reiniciar memória**.
* **Vínculo de Dispositivos da Conta e Registro Técnico Mínimo Antiabuso:** Geramos no aparelho um código criptográfico irreversível (**hash SHA-256**) derivado do identificador interno da instalação do Android (`ANDROID_ID`, ou de um UUID aleatório local caso indisponível), sem conter identificadores de publicidade:
  * **Enquanto uma Conta Google estiver ativa**, o hash do dispositivo é associado ao UID da sua conta no registro técnico de dispositivos vinculados à conta (com datas de cadastro e último acesso) exclusivamente para gerenciar a sincronização multi-dispositivo (até **10 aparelhos simultâneos**, com remoção automática do dispositivo mais antigo por critério LRU), sendo esse vínculo apagado em cascata na exclusão integral da conta.
  * Em paralelo, um registro técnico mínimo antiabuso de dispositivo (**sem conteúdo de conversas e sem UID da conta**) permanece no servidor estritamente para: (i) controlar a cota diária do plano gratuito (12 mensagens no primeiro dia UTC apenas quando for simultaneamente o primeiro acesso do dispositivo e da conta, sem histórico prévio nem outro aparelho vinculado em dias anteriores, e 10 mensagens/dia nos dias seguintes ou em aparelhos adicionais, com teto de 5 isenções SOS/dia UTC); (ii) controlar eventual fallback de cooldown da Ficha Pessoal em contexto anônimo; (iii) prevenir fraudes e contornos de cota por recriação repetida de sessões; e (iv) confirmar recibos de conclusão da exclusão de dados.
* **Sinal Pseudônimo de Cooldown da Ficha Pessoal (Identidade Google):** Para Contas Google, o intervalo mínimo de 15 dias corridos entre gerações da Ficha Pessoal é controlado no servidor por um **hash SHA-256 irreversível derivado do identificador da Conta Google**, sem armazenar e-mail nem conteúdo pessoal. Esse código acompanha a conta entre dispositivos, sobrevive à exclusão da conta pelo prazo máximo de até **30 (trinta) dias** exclusivamente para impedir burla ao intervalo técnico e é eliminado automaticamente após esse prazo.
* **Sinal Pseudônimo de Rede (Endereço IP):** Durante as requisições autenticadas às nossas funções de servidor (incluindo IA, sincronização em nuvem e envio de denúncias/feedbacks), seu endereço IP é recebido transitoriamente pela borda da infraestrutura de rede para roteamento HTTPS/TLS e imediatamente convertido em um **código criptográfico HMAC-SHA256** para proteção contra abuso e *rate limiting*. **O endereço IP em claro não é gravado nas tabelas operacionais do aplicativo**, e o código HMAC é eliminado automaticamente em até **30 dias**.
* **Metadados Operacionais de Uso, Moderação e Sincronização:** Contadores diários de uso (cota Free e teto operacional de até 500 mensagens/dia no Pro), reservas idempotentes de requisições e cache de recuperação para evitar cobrança dupla de cota em queda de conexão, status de assinatura/direitos de acesso, roteamento técnico de conversas, recibos de limpeza de memória, controles antiabuso de frequência (por usuário, dispositivo e rede) e hashes SHA-256 de conteúdo para bloqueio de denúncias/feedbacks duplicados por 24 horas (eliminados em até 30 dias), registros técnicos *tombstone* de exclusão (apenas identificadores e datas, sem conteúdo, para sincronização multi-dispositivo) e rascunhos locais cifrados no aparelho (edição pendente e rascunho em andamento da Ficha Pessoal).
* **Detecção Local de País (Painel SOS):** Para exibir os contatos públicos de apoio correspondentes ao seu país quando o painel SOS é acionado, o Aplicativo consulta **exclusivamente no dispositivo** o código ISO do país da rede celular/SIM ou a região configurada no Android — sem acessar GPS e sem transmitir sua localização ao servidor.
* **Permissões Funcionais do Sistema Android:** Além das permissões opcionais (`RECORD_AUDIO`, `USE_BIOMETRIC` e `POST_NOTIFICATIONS`), o Aplicativo declara permissões técnicas estritamente operacionais que não coletam nem transmitem dados pessoais: `INTERNET` (para comunicação segura com os servidores do Serviço), `ACCESS_NETWORK_STATE` (para verificar se há conexão ativa antes de requisições ou consulta dos documentos legais) e `RECEIVE_BOOT_COMPLETED` (para reagendar notificações locais autorizadas após reinicialização, atualização do aplicativo ou mudança de fuso/horário no aparelho). A resposta tátil configurável em Preferências utiliza o retorno háptico nativo da interface do Android, sem requerer permissão dedicada de vibração.

### 1.3. Informações íntimas ou sensíveis inseridas voluntariamente

> ⚠️ **AVISO IMPORTANTE SOBRE CONTEÚDO PESSOAL E FICHA PESSOAL**
>
> O Lumio AI é uma ferramenta de **Estilo de Vida e Bem-Estar Geral** e **não solicita, não exige e não realiza tratamento clínico de informações médicas, prontuários ou diagnósticos**. A **Ficha Pessoal** é um recurso opcional integrado ao Aplicativo cujo preenchimento e envio são inteiramente facultativos e realizados por iniciativa exclusiva do Usuário sob os termos e garantias desta Política. Caso você decida escrever livremente nas conversas ou responder à Ficha Pessoal conteúdos de natureza íntima que possam ser classificados como **dados pessoais sensíveis** ou **categorias especiais de dados** pela legislação aplicável (como LGPD ou GDPR), você declara estar ciente de que esse tratamento ocorre mediante sua escolha ativa para entregar a resposta, o relatório reflexivo e a personalização solicitada por você.

* **Recomendação importante:** Recomendamos expressamente que você **não** insira informações médicas ou clínicas sigilosas, documentos oficiais, dados bancários ou informações identificáveis de terceiros.
* **Garantia de finalidade:** Eventuais informações íntimas ou sensíveis inseridas voluntariamente por você são utilizadas exclusivamente para executar a funcionalidade solicitada no Aplicativo e **jamais são usadas para publicidade direcionada, pontuação de crédito, decisões de emprego, seguros, treinamento de modelos próprios de IA ou divulgação pública**.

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
* Operar o chat interativo e gerar respostas dos Lumis e relatórios reflexivos da Ficha Pessoal;
* Personalizar a continuidade das conversas usando seu perfil, Memória Persistente e dossiê/objetivos (quando aplicáveis);
* Autenticar e manter a segurança de sua sessão e conta;
* Sincronizar de forma cifrada e restaurar seu perfil, conversas, favoritos, Memória Persistente e histórico de Fichas Pessoais entre até 10 dispositivos vinculados à sua Conta Google;
* Validar direitos de assinatura, pacotes de mensagens e compras via **Google Play Billing**;
* Exibir contatos públicos adequados ao seu país no recurso informativo SOS e proteger o aparelho localmente via PIN/biometria quando ativados;
* Receber e analisar denúncias de respostas inadequadas e feedbacks enviados por você, aprimorando filtros de segurança;
* Aplicar cotas do plano gratuito, limite operacional de uso razoável (até 500 mensagens/dia no Pro), intervalo de 15 dias da Ficha Pessoal (por identidade Google/dispositivo), cotas da nuvem, remoção de contas anônimas inativas após 30 dias e prevenção contra fraudes, scripts ou abusos;
* Entregar lembretes por notificações exclusivamente locais quando autorizadas por você (Cláusula 11);
* Cumprir obrigações legais, regulatórias e requisições válidas de autoridades competentes.

**Não vendemos seus dados pessoais e não exibimos publicidade de terceiros.**

---

## 3. BASES LEGAIS DO TRATAMENTO (LGPD E GDPR)

Conforme a legislação aplicável (incluindo LGPD no Brasil e GDPR/UK GDPR na Europa/Reino Unido), cada atividade de tratamento apoia-se em uma base legal específica:

| Finalidade / Categoria de Dados | Base Legal (LGPD) | Base Legal (GDPR / UK GDPR) |
|---|---|---|
| Criação e gestão de sessão/conta, sincronização cifrada em nuvem (Contas Google), envio de mensagens para geração de resposta, perfil básico, processamento da Ficha Pessoal voluntariamente enviada pelo assinante Pro e validação de compras/assinaturas | **Execução de contrato** (art. 7º, V) | **Execução de contrato** (art. 6(1)(b)) |
| Ativação da entrada por voz, notificações locais opcionais e eventual tratamento de dados pessoais sensíveis que o Usuário decida inserir livremente nas conversas ou na Ficha Pessoal (mediante aceite prévio dos documentos legais, aviso destacado da Cláusula 1.3 e acionamento voluntário do recurso) | **Consentimento específico e em destaque** (art. 7º, I e art. 11, I) | **Consentimento explícito** (art. 6(1)(a) e art. 9(2)(a)) |
| Controles antiabuso e antifraude (hash do dispositivo, vínculo técnico de dispositivos da conta, hash de cooldown por identidade Google, HMAC de rede, prevenção de duplicidade em denúncias, limites técnicos, purga de sessões anônimas inativas e moderação) | **Legítimo interesse** / prevenção à fraude (art. 7º, IX e art. 11, II, 'g' quando aplicável) | **Interesse legítimo** (art. 6(1)(f)) na segurança e integridade do Serviço |
| Cumprimento de obrigações fiscais, legais e resposta a ordens judiciais/administrativas | **Cumprimento de obrigação legal ou regulatória** (art. 7º, II) | **Obrigação legal** (art. 6(1)(c)) |

**Fornecimento Obrigatório vs. Opcional (GDPR art. 13(2)(e)):** Nome/apelido, data de nascimento (verificação de maioridade 18+), seleção de gênero/idioma e aceite dos termos são necessários para iniciar o Serviço; sem eles não é possível operar o Aplicativo. Já o Login com Google (no modo gratuito — sendo obrigatório para sincronização em nuvem e contratação de planos/pacotes pagos), a Ficha Pessoal, o microfone, as notificações locais, o bloqueio por PIN/biometria, as denúncias e os feedbacks são **opcionais** — a recusa em fornecê-los apenas impede o uso da respectiva funcionalidade adicional.

---

## 4. COMPARTILHAMENTO DE DADOS COM TERCEIROS E SUBOPERADORES

Não vendemos nem alugamos seus dados. Compartilhamos dados apenas com categorias estritas de provedores técnicos indispensáveis à operação do Serviço:

### 4.1. Provedor(es) Terceirizado(s) de Infraestrutura de Inteligência Artificial Generativa (LLM)
Para gerar as respostas dos Lumis, resumos de memória e resultados da Ficha Pessoal, o conteúdo das mensagens enviadas no contexto da requisição — juntamente com o nome/apelido, idade numérica calculada (nunca a data de nascimento), gênero, idioma, objetivos e resumos/dossiê quando aplicáveis — é transmitido de forma cifrada (**HTTPS/TLS**) a provedor(es) terceirizado(s) de infraestrutura de API de modelos de linguagem selecionado(s) a critério do Desenvolvedor.
* **Não treinamento pelo Desenvolvedor:** O Desenvolvedor **NÃO** utiliza suas conversas, sua Memória Persistente nem os dados da sua Ficha Pessoal para treinar modelos próprios de inteligência artificial.
* O envio aos provedores terceirizados ocorre estritamente para processar sua solicitação e produzir o texto de resposta em tempo real.
* O tratamento pelo provedor terceirizado submete-se às configurações técnicas de API e aos respectivos termos contratuais do fornecedor, cujos servidores podem operar fora do país de residência do Usuário. Sempre que disponibilizado pelo fornecedor, adotamos configurações de API voltadas ao não uso para treinamento e à minimização de retenção e proteção dos dados; contudo, como não controlamos diretamente a infraestrutura interna de terceiros, reiteramos a orientação para que não insira dados clínicos sigilosos ou segredos confidenciais nas mensagens.
* Informações detalhadas sobre as categorias de destinatários e, quando exigido por lei aplicável, sobre os suboperadores vigentes podem ser solicitadas pelo canal da Cláusula 13.

### 4.2. Provedor de Backend, Autenticação e Banco de Dados — Supabase
Utilizamos a infraestrutura do **Supabase** (hospedada em nuvem nos Estados Unidos) para autenticação de sessões (anônimas e Google), validação de acesso às funções do servidor (*Edge Functions*), controle de cotas/assinaturas, controles antiabuso de dispositivo/rede/cooldown, cache temporário cifrado de recuperação de respostas e snapshot cifrado da última Ficha Pessoal.
* **Modo "Entrar sem uma conta" (anônimo):** O Supabase **não** armazena seu perfil pessoal nem seu histórico de conversas de chat, tratando apenas sessão anônima, cotas, controles antiabuso e cache temporário cifrado de recuperação.
* **Contas vinculadas ao Login com Google:** O Supabase armazena de forma **cifrada em repouso (AES-256-GCM com subchave exclusiva por usuário derivada via HKDF-SHA-256 a partir de chave dedicada no cofre *Vault*)** os dados sincronizados da sua conta — perfil inicial (incluindo referência à última conversa aberta), conversas, resumos contextuais, mensagens, favoritos, Memória Persistente por Lumi e histórico de relatórios da Ficha Pessoal — além do vínculo técnico dos dispositivos ativos e do hash irreversível de cooldown da Ficha Pessoal.

### 4.3. Provedor de E-mail Transacional
Utilizamos o serviço **Resend** exclusivamente para encaminhar ao endereço da equipe do Lumio AI as denúncias de mensagens e os feedbacks enviados voluntariamente por você no Aplicativo, acompanhados de identificador pseudônimo e idioma.

### 4.4. Google (Google Play Billing, Google Sign-In e Serviços do Sistema Android)
* **Google Play Billing:** processa pagamentos, assinaturas, renovações e reembolsos, regido pela Política de Privacidade do Google. Não temos acesso aos seus dados financeiros.
* **Google Sign-In (*AndroidX Credential Manager / Google Identity Services*):** quando você opta por entrar com sua Conta Google, a autenticação é intermediada pelos serviços oficiais do Google.
* **Reconhecimento de Voz e Áudio do Sistema:** quando você aciona voluntariamente o ditado por voz (`RECORD_AUDIO`) ou leitura em áudio, no Android 12 ou superior o Aplicativo prioriza o reconhecimento de voz local no próprio aparelho (*on-device*) quando disponível, recorrendo apenas como alternativa ao motor de voz configurado no sistema Android (como o Serviço de Voz do Google ou do fabricante do aparelho).

### 4.5. Hospedagem de Documentos Estáticos e Portal de Exclusão — GitHub Pages
Utilizamos o **GitHub Pages** para hospedar:
* **Os documentos legais exibidos dentro do Aplicativo:** carregados em WebView isolado com **JavaScript desativado**, **cookies primários e de terceiros desativados**, **bloqueio de conteúdo misto**, sem armazenamento local persistente de DOM, sem acesso a arquivos ou provedores de conteúdo locais, sem cache, restrito ao domínio oficial do Serviço e com cancelamento imediato diante de erro de certificado SSL. Eventuais links externos `https://` são abertos no navegador do sistema, e quaisquer dados ou armazenamento residuais do componente WebView são apagados integralmente quando você executa a exclusão de dados no Aplicativo.
* **A página informativa SOS (`sos.html`) e o portal web de exclusão de conta (`delete-account.html`):** acessados externamente no navegador do dispositivo (o portal de exclusão executa JavaScript exclusivamente no navegador externo do Usuário para autenticação OAuth PKCE com o Google e comunicação HTTPS direta com o backend Supabase). O GitHub Pages recebe apenas metadados técnicos padrão de conexão HTTPS (como endereço IP de origem e cabeçalho *User-Agent*).

### 4.6. Autoridades Públicas, Formalização e Sucessão
Podemos divulgar informações estritamente necessárias para cumprir obrigação legal, decisão judicial ou requisição legítima de autoridade competente, bem como para proteger direitos, segurança ou prevenir fraudes. Em caso de futura formalização do Desenvolvedor como pessoa jurídica, transferência de titularidade do Aplicativo ou operação societária, os dados associados poderão ser transferidos com preservação integral das garantias desta Política e aviso prévio aos usuários.

---

## 5. TRANSFERÊNCIA INTERNACIONAL DE DADOS

Os provedores de infraestrutura de nuvem, sincronização, e-mail transacional e inteligência artificial referidos na Cláusula 4 operam servidores localizados fora do país de residência do Usuário — incluindo nos **Estados Unidos** e em outras jurisdições onde operem os respectivos provedores técnicos.

Essas transferências ocorrem com a finalidade específica de executar os recursos solicitados pelo Usuário (geração de respostas, relatórios, sincronização em nuvem, autenticação e encaminhamento de denúncias/feedbacks), por meio de transmissão cifrada em trânsito (**HTTPS/TLS**) e pelo período estritamente limitado à entrega da funcionalidade ou aos prazos de retenção definidos na Cláusula 7.

Adotamos medidas técnicas e contratuais proporcionais para proteger esses fluxos transfronteiriços, incluindo: (i) criptografia obrigatória em trânsito (**HTTPS/TLS**); (ii) minimização de dados (remoção completa de data de nascimento nas chamadas de IA, pseudonimização de identificadores e uso de HMAC/SHA-256 para sinais de rede, dispositivo e cooldown); (iii) cifragem forte em repouso no servidor (**AES-256-GCM** com subchaves exclusivas por usuário derivadas via **HKDF-SHA-256** a partir de chave dedicada em cofre seguro *Vault* para sincronização em nuvem, **AES-256-GCM** com chave dedicada no *Vault* para o snapshot da Ficha Pessoal e **AES-256-GCM** com chave derivada via **HKDF-SHA-256** no cache temporário de recuperação); e (iv) utilização dos mecanismos jurídicos válidos para cada jurisdição, observando que instrumentos estrangeiros genéricos de fornecedores não substituem, por si sós, as cláusulas contratuais específicas exigidas localmente.

Nos termos da **LGPD (art. 33 e Resolução CD/ANPD nº 19/2024)**, do **GDPR / UK GDPR (Capítulo V)** e de legislações equivalentes, as transferências internacionais amparam-se nos mecanismos aplicáveis conforme o caso — incluindo decisões de adequação quando existentes, **Cláusulas-Padrão Contratuais aprovadas pela ANPD** quando aplicáveis no Brasil, *Standard Contractual Clauses* (SCCs) / *IDTA* no EEE e no Reino Unido ou, quando não aplicável outro mecanismo específico, a **ciência e o consentimento específico do titular quanto ao caráter internacional do processamento indispensável à operação do Serviço** (LGPD, art. 33, VIII; GDPR/UK GDPR, art. 49(1)(a)/(b)). A responsabilidade pelo tratamento e pelo atendimento ao titular permanece com o Controlador indicado na Cláusula 13, podendo você solicitar informações adicionais sobre essas transferências ou encerrar o fluxo excluindo sua conta a qualquer momento.

---

## 6. SEGURANÇA DOS DADOS E ARMAZENAMENTO

Implementamos salvaguardas técnicas e administrativas em camadas:
* **No seu dispositivo:** Campos sensíveis armazenados no banco local (Room — mensagens, títulos, resumos, dossiês e histórico de relatórios), preferências pessoais (DataStore), rascunhos locais e sessão autenticada são cifrados individualmente com **AES-256-GCM** usando chaves geradas e protegidas no **Android Keystore** do aparelho. O Aplicativo bloqueia backups automáticos em nuvem do Android e transferências entre dispositivos (`allowBackup="false"` e regras explícitas de exclusão), bloqueia capturas de tela/prévia em aplicativos recentes (`FLAG_SECURE` no primeiro frame, quando o PIN está ativo e em Android 9–12, além de `setRecentsScreenshotEnabled(false)` no Android 13+), marca conteúdo copiado como sensível na área de transferência (`EXTRA_IS_SENSITIVE`), não permite tráfego de rede sem criptografia (`usesCleartextTraffic="false"`) e limpa integralmente dados locais, PIN e chave biométrica do Keystore ao desconectar ou trocar de conta.
* **Em trânsito:** Todas as comunicações entre o Aplicativo e nossos servidores e documentos ocorrem exclusivamente sobre **HTTPS/TLS** válido (com cancelamento imediato no WebView diante de erro de certificado SSL).
* **No backend:** Chaves de API dos provedores de IA e segredos privilegiados residem exclusivamente no servidor (nunca no aplicativo); o banco remoto aplica *Row Level Security* (RLS), validação estrita de tokens JWT em cada chamada, HMAC de rede com segredo isolado, **AES-256-GCM com subchaves exclusivas por usuário derivadas via HKDF-SHA-256 a partir de chave dedicada no *Vault*** (com validação contextual de integridade) para os dados sincronizados em nuvem de Contas Google, **AES-256-GCM com chave dedicada no *Vault*** para o snapshot da última Ficha Pessoal e **AES-256-GCM com chave derivada via HKDF-SHA-256** a partir de segredo isolado do servidor para o cache temporário de recuperação de respostas.

Nenhum sistema digital é 100% invulnerável. Caso ocorra incidente de segurança relevante que possa acarretar risco ou dano relevante aos titulares, adotaremos as medidas de contenção cabíveis e realizaremos as notificações exigidas às autoridades e aos usuários afetados conforme a legislação aplicável.

---

## 7. RETENÇÃO, CONTROLE DE MEMÓRIA E EXCLUSÃO DE DADOS

### 7.1. Prazos de Retenção por Categoria de Dados

| Categoria de Dados | Onde Fica Armazenada | Prazo de Retenção |
|---|---|---|
| Conversas, histórico, favoritos, perfil inicial (nome, nascimento, gênero), Memória Persistente local, histórico de relatórios da Ficha Pessoal e rascunhos locais cifrados (edição pendente e rascunho da Ficha Pessoal) | Dispositivo do Usuário (cifrado) | Enquanto o Aplicativo permanecer instalado na conta ativa, até exclusão individual, uso de **Reiniciar memória**, **Sair** da conta Google, troca de conta, **Excluir todos os dados** ou desinstalação/limpeza no sistema. |
| Dados sincronizados em nuvem de Contas Google (perfil inicial — incluindo referência à última conversa aberta —, conversas, resumos, mensagens, favoritos, Memória Persistente por Lumi e histórico da Ficha Pessoal) e registros técnicos de exclusão (*tombstones* sem conteúdo) | Servidor Supabase (cifrado via Vault/HKDF) | Mantidos enquanto a Conta Google estiver ativa no Serviço, até exclusão individual (que remove fisicamente as mensagens filhas e grava *tombstone* sem conteúdo para propagar a exclusão aos demais aparelhos) ou exclusão integral da conta. Registros *tombstone* são purgados automaticamente por rotina periódica programada após **90 (noventa) dias**. |
| Cadastro de sessão/conta, vínculo técnico de dispositivos (até 10 aparelhos LRU), direitos de assinatura, rotas técnicas de conversa e recibos de limpeza de memória | Servidor Supabase | **Contas Google:** mantidos enquanto a conta existir, apagados em cascata na exclusão integral (sem purga automática por inatividade atualmente), com exceção dos recibos de limpeza de memória, purgados automaticamente por rotina periódica programada após **30 (trinta) dias**. **Contas anônimas:** eliminadas automaticamente após **30 (trinta) dias** consecutivos de inatividade sem plano Pro ativo. |
| Cache temporário de recuperação de respostas | Servidor Supabase (cifrado via HKDF/AES-256-GCM) | O **conteúdo cifrado da resposta** é removido imediatamente após a confirmação de entrega ao dispositivo ou expirado automaticamente em **1 dia** (mensagens/resumos) ou **15 dias** (Ficha Pessoal). Os **metadados técnicos mínimos de idempotência** (sem conteúdo da resposta) são purgados automaticamente por rotina periódica programada em até **30 (trinta) dias**. |
| Snapshot cifrado da última Ficha Pessoal | Servidor Supabase (cifrado via Vault) | Mantido enquanto a conta estiver ativa (para comparações evolutivas e restauração), até que você acione **Reiniciar memória (Ficha Pessoal)** ou **Excluir todos os dados**. |
| Sinal pseudônimo de cooldown da Ficha Pessoal (hash SHA-256 irreversível do identificador Google) | Servidor Supabase | Eliminado automaticamente por rotina periódica programada em até **30 (trinta) dias**, podendo permanecer durante esse prazo estrito mesmo após exclusão da conta para preservar o intervalo técnico de 15 dias. |
| Metadados operacionais e antiabuso (HMAC de rede, reservas, contadores diários, isenções SOS e hash SHA-256 para controle de duplicidade e limite de denúncias/feedbacks) | Servidor Supabase | Eliminados automaticamente por rotina periódica programada em até **30 (trinta) dias**. |
| Registro técnico mínimo antiabuso de dispositivo (hash SHA-256 do dispositivo, contadores de cota gratuita e limites antiabuso de dispositivo, fallback de cooldown anônimo e hash do recibo de exclusão, **sem conteúdo de conversas e sem UID da conta**) | Servidor Supabase | Mantido enquanto necessário ao interesse legítimo de prevenir fraude, burla de cota gratuita, evasão em contexto anônimo e comprovação técnica de exclusão; registros órfãos (sem vínculo ativo a nenhuma conta) e inativos há mais de **60 (sessenta) dias** são purgados automaticamente por rotina periódica programada. |
| Denúncias de mensagens e feedbacks enviados | Caixa de suporte via Resend | Mantidos por até **24 (vinte e quatro) meses** a contar do recebimento para análise de moderação, melhoria de segurança e auditoria interna, salvo necessidade de preservação adicional por obrigação legal ou defesa regular de direitos. |

### 7.2. Seus Mecanismos Diretos de Controle e Exclusão (Dentro e Fora do App)
1. **Limpeza Seletiva de Memória (no App):** Em **Configurações → Reiniciar memória**, você pode apagar seletivamente a **Memória Persistente** das conversas (Free e Pro — propagada também para a nuvem em Contas Google via *tombstones*) e, enquanto possuir assinatura Pro ativa, os dados de personalização e snapshot da **Ficha Pessoal** usados pelos Lumis. **Atenção:** (a) reiniciar a Memória Persistente **não apaga as conversas anteriores**, e retomar uma conversa antiga fará com que o conteúdo dela volte a ser considerado pela IA (podendo formar nova memória evolutiva); (b) limpar a Ficha Pessoal em **Reiniciar memória** apaga o dossiê, objetivos e snapshot de comparação usados pelos Lumis, **mantendo os relatórios já salvos no Histórico** (os quais podem ser excluídos individualmente no próprio Histórico); e (c) o intervalo técnico de 15 dias entre fichas permanece preservado. Após eventual encerramento ou downgrade do plano Pro, você também pode solicitar gratuitamente a remoção seletiva exclusiva do dossiê, objetivos e snapshot da Ficha Pessoal (sem precisar renovar assinatura nem excluir a conta ou conversas) pelo canal da Cláusula 13.
2. **Sair da Conta (Contas Google):** Em **Configurações → Conta → Sair**, o Aplicativo tenta sincronizar eventuais alterações pendentes e, em seguida, remove integralmente todos os dados locais da conta do aparelho (incluindo PIN e biometria), mantendo a cópia cifrada na nuvem para acesso futuro. **Sair da conta apenas desconecta o dispositivo — não exclui a conta nem os dados na nuvem.**
3. **Exclusão Completa Dentro do App:** Em **Configurações → Excluir todos os dados**, o Aplicativo executa exclusão imediata e irreversível de sua conta de autenticação no Supabase, todos os dados sincronizados em nuvem e registros *tombstone*, vínculo técnico de dispositivos, direitos de acesso, snapshot cifrado da Ficha Pessoal, banco local Room, preferências DataStore, caches, armazenamento e dados residuais do WebView, área de transferência gerada pelo app e chaves do Android Keystore — preservando apenas o registro técnico mínimo antiabuso de dispositivo (sem dados de conteúdo e sem UID), eventual hash irreversível de cooldown da Ficha Pessoal pelo prazo remanescente de até 30 dias e backups automáticos de infraestrutura pelo seu ciclo técnico de rotação.
4. **Exclusão Fora do App (Web / Pós-Desinstalação — Google Play Account Deletion):**
   * **Via Portal Web de Autoatendimento (Contas Google):** Caso já tenha desinstalado o Aplicativo e possua conta vinculada via **Login com Google**, você pode acessar em um **navegador web externo** o portal oficial **`https://omniq-str.github.io/lumio-terms/delete-account.html`**, autenticar-se com a mesma Conta Google e confirmar a exclusão — executando **eliminação imediata e irreversível** da conta e de todos os dados remotos associados (com o mesmo escopo descrito no item 3 acima). Se o Aplicativo ainda estiver instalado no aparelho, recomenda-se usar **Configurações → Excluir todos os dados** diretamente no app; caso a conta seja excluída pela Web enquanto logada em outro aparelho, o Aplicativo detectará a revogação da sessão e apagará automaticamente os dados locais daquele dispositivo.
   * **Via Alternativa por E-mail:** Alternativamente, você pode solicitar a exclusão enviando um e-mail para **`support.lumioai@gmail.com`** com o assunto **"Exclusão de Conta e Dados — Lumio AI"**, a partir do mesmo endereço de e-mail da Conta Google utilizada no Aplicativo (ou informando dados suficientes para validar sua titularidade). A solicitação será processada em até **15 (quinze) dias corridos** (observados os prazos legais aplicáveis).
   * *Nota sobre acesso anônimo sem Login Google:* Se você utilizou exclusivamente o modo "Entrar sem uma conta" (sem vincular Conta Google) e desinstalou o Aplicativo, todos os dados locais foram apagados pela desinstalação e não é tecnicamente possível identificar você sem o dispositivo/sessão original, sendo os metadados operacionais e a sessão anônima inativa eliminados automaticamente em até **30 dias**.

### 7.3. Encerramento ou Downgrade do Plano Pro
Quando uma assinatura Pro é cancelada ou expira, **não apagamos automaticamente** suas conversas nem seus relatórios da Ficha Pessoal: conversas com Lumis Pro passam para o modo **somente leitura** (no dispositivo e, se Conta Google, na nuvem) até eventual renovação, enquanto o histórico permanece sob seu controle. Caso exista um dossiê/objetivos ativo da última Ficha Pessoal, ele poderá continuar influenciando a personalização das conversas com a **Yani**. **A revogação do uso do dossiê e dos objetivos da Ficha Pessoal nunca depende de manter ou renovar assinatura paga:** caso deseje removê-lo preventivamente, execute a limpeza seletiva em **Configurações → Reiniciar memória** antes do término do ciclo Pro; após o downgrade, você pode solicitar a qualquer tempo a **remoção seletiva e gratuita exclusivamente do dossiê, objetivos e snapshot da Ficha Pessoal — sem excluir sua conta nem perder o histórico de conversas — pelo canal de privacidade da Cláusula 13**, com atendimento prioritário sem demora injustificada (além da opção de exclusão integral em **Configurações → Excluir todos os dados**).

---

## 8. DIREITOS DO TITULAR E ANEXOS REGIONAIS

Independentemente da sua localidade, respeitamos e facilitamos seus direitos de privacidade. Sujeito às condições da lei aplicável ao seu país, você pode solicitar pelo e-mail **`support.lumioai@gmail.com`**:
* Confirmação da existência de tratamento e acesso aos dados pessoais mantidos em nossos servidores;
* Correção ou atualização de dados incompletos, inexatos ou desatualizados (observado que dados locais podem ser editados ou removidos diretamente no aparelho);
* Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;
* Portabilidade dos dados aplicáveis, quando tecnicamente exigida por lei;
* Informação sobre entidades públicas e privadas com as quais houve compartilhamento;
* **Revogação do consentimento** a qualquer tempo (inclusive mediante reinício de memória, desativação de permissões no Android, solicitação gratuita ao suporte ou exclusão completa da conta dentro ou fora do app);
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
* **Categorias Coletadas (últimos 12 meses):** Identificadores técnicos e de conta (UID anônimo, dados básicos de Login com Google quando usado, hash pseudônimo do dispositivo vinculado à conta e no registro técnico antiabuso, hash irreversível de cooldown por identidade Google e HMAC de rede), conteúdo gerado pelo usuário e dados sincronizados de forma cifrada em nuvem para Contas Google (mensagens, títulos, resumos, favoritos, objetivos, relatórios/dossiê da Ficha Pessoal, feedbacks e denúncias), informações demográficas voluntárias (data de nascimento/idade calculada, gênero e idioma) e preferências de personalização.
* **Não Venda e Não Compartilhamento (*Do Not Sell or Share*):** **Não vendemos** seus dados pessoais nem os **compartilhamos** para publicidade comportamental entre contextos (*cross-context behavioral advertising*).
* **Direitos Estaduais:** Você tem o direito de solicitar acesso/conhecimento, correção, exclusão, **limitação do uso e divulgação de informações pessoais sensíveis (*Limit the Use of My Sensitive Personal Information*)** ao estritamente necessário para prestar o Serviço solicitado, bem como o **direito à não discriminação** por exercer seus direitos. Solicitações podem ser feitas por você ou por agente autorizado devidamente comprovado pelo canal da Cláusula 13.

### 8.4. Demais Jurisdições (Canadá, América Latina e Ásia-Pacífico)
Em países como Canadá (PIPEDA e legislações provinciais), Suíça, países da América Latina, Japão (APPI) e Coreia do Sul (PIPA), respeitamos os direitos obrigatórios previstos na legislação local aplicável ao titular e disponibilizamos esclarecimentos específicos sobre transferências internacionais e suboperadores mediante solicitação pelo e-mail de privacidade, observada a elegibilidade territorial definida na Cláusula 1.5 dos Termos de Uso.

---

## 9. CRIANÇAS E ADOLESCENTES (PROIBIÇÃO A MENORES DE 18 ANOS)

O Lumio AI é destinado **exclusivamente a maiores de 18 anos** (Cláusula 1 dos Termos de Uso). Não direcionamos o Aplicativo a crianças ou adolescentes e não coletamos intencionalmente dados pessoais de menores de idade, em conformidade com o Estatuto Digital da Criança e do Adolescente (Lei nº 15.211/2025 no Brasil, já vigente), COPPA (EUA), GDPR e leis equivalentes. Na versão atual, a restrição etária (18+) opera por meio da classificação e dos controles da Google Play Store combinados à aferição obrigatória da data de nascimento no Aplicativo. Eventuais sinais etários oficiais fornecidos por lojas de aplicativos, sistemas operacionais ou APIs autorizadas (como a *Google Play Age Signals API*), quando habilitados ou aplicáveis, são processados exclusivamente para verificação etária e conformidade legal, sem retenção para perfilamento, publicidade ou compartilhamento com terceiros. Caso pais, responsáveis ou terceiros identifiquem — ou sejam detectados indícios razoáveis de — que um menor de 18 anos forneceu dados ao Aplicativo, pedimos que nos notifiquem imediatamente em **`support.lumioai@gmail.com`** para que procedamos ao encerramento sumário e à eliminação imediata dos dados associados (ressalvada apenas eventual preservação mínima estritamente imposta por lei).

---

## 10. BIBLIOTECAS DE TERCEIROS (SDKs) E DIAGNÓSTICO

Na versão atual do Aplicativo, **não integramos SDKs de publicidade, analytics comportamental ou *crash reporting* de terceiros**. O Lumio AI utiliza apenas bibliotecas técnicas essenciais à operação segura, autenticação e funcionamento nativo (como cliente Supabase, Ktor, Google Play Billing Library, AndroidX Credentials / Google Identity Services, AndroidX Room, DataStore, Biometric e bibliotecas locais de renderização de interface e animação como Coil e Lottie), mantendo total aderência ao formulário *Data Safety* do Google Play Console. Caso bibliotecas de diagnóstico técnico venham a ser integradas em versões futuras, esta Política e a declaração da loja serão atualizadas previamente.

---

## 11. NOTIFICAÇÕES LOCAIS

O Aplicativo **não utiliza serviços de notificação push remota (como Firebase Cloud Messaging) e não coleta tokens de notificação push**.

Caso você conceda permissão de notificações no dispositivo (`POST_NOTIFICATIONS`) e mantenha a opção ativada em Configurações, o Lumio AI agenda **notificações exclusivamente locais no aparelho** (via `JobScheduler` / `AlarmManager`, com reagendamento local após reinicialização, atualização ou mudança de fuso/horário via `RECEIVE_BOOT_COMPLETED`), para até quatro situações:
1. Aviso de renovação dos créditos gratuitos da Yani após esgotamento no dia anterior (mediante consulta pontual de saldo na sessão autenticada);
2. Aviso quando um pacote de mensagens avulsas estiver próximo do fim (5 ou menos mensagens restantes, igualmente mediante consulta pontual de saldo na sessão autenticada);
3. Até 3 lembretes opcionais de retorno em etapas progressivas de inatividade (após intervalos sequenciais de 3, 6 e 14 dias sem envio de mensagens), que podem exibir localmente o seu nome configurado no aparelho — **omitindo automaticamente o nome caso o bloqueio por PIN esteja ativado**;
4. Aviso quando o intervalo de 15 dias para nova Ficha Pessoal estiver concluído (exclusivo para assinantes Pro).

Você pode desativar essas notificações a qualquer momento nas Configurações do Aplicativo ou nas configurações do sistema Android.

---

## 12. ALTERAÇÕES A ESTA POLÍTICA

Podemos atualizar esta Política periodicamente para refletir aprimoramentos de segurança, ajustes técnicos no Aplicativo ou mudanças legislativas. A data da última revisão constará sempre no topo do documento, e alterações significativas serão destacadas dentro do Aplicativo. Quando qualquer modificação envolver novas finalidades incompatíveis com o consentimento anterior ou exigir nova autorização expressa por lei (especialmente envolvendo dados pessoais sensíveis), solicitaremos seu novo consentimento destacado ou ofereceremos a opção de encerrar e excluir sua conta antes que as alterações produzam efeitos.

---

## 13. CONTATO E ENCARREGADO PELO TRATAMENTO DE DADOS (PRIVACIDADE / DPO)

Para exercer qualquer direito previsto nesta Política, solicitar informações sobre transferências internacionais ou suboperadores, requerer remoção de dossiê ou exclusão de conta fora do Aplicativo ou enviar dúvidas sobre privacidade:

* **Controlador:** Leandro Venturini Azevedo (nome de publicação particular: **OmniQ** — desenvolvedor independente, pessoa física)
* **Domicílio:** Carmo do Rio Claro – MG, Brasil
* **Canal Oficial de Privacidade / Encarregado (LGPD) / Suporte:** `support.lumioai@gmail.com`

Na qualidade de desenvolvedor independente pessoa física, o próprio titular atua como ponto de contato e canal de atendimento para questões de privacidade nos termos da LGPD e da regulamentação da ANPD, comprometendo-se a designar e divulgar formalmente um Encarregado/DPO adicional ou representante local na União Europeia/Reino Unido (Art. 27 do GDPR/UK GDPR) sempre que exigido pela legislação aplicável.
