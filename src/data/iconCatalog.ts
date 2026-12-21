export type CoreAppIconId =
  | 'camera'
  | 'music'
  | 'messages'
  | 'maps'
  | 'weather'
  | 'calendar';

export type Batch1AppIconId =
  | 'clock'
  | 'calculator'
  | 'gallery'
  | 'folder'
  | 'phone'
  | 'mail';

export type Batch2AppIconId =
  | 'instagram'
  | 'telegram'
  | 'youtube'
  | 'chrome'
  | 'drive'
  | 'playstore';

export type AppIconId = CoreAppIconId | Batch1AppIconId | Batch2AppIconId;

export type BoardId = 'fosco' | 'dobra' | 'poliedro';

export type BatchId = 'lote-02' | 'lote-01' | 'lote-00';

export interface AppSpec {
  id: AppIconId;
  name: string;
  reference: string;
  category: string;
  primaryGeometry: string;
  batch: BatchId;
  resourceName: string;
  pngFilename: string;
  packageName: string;
  componentCount: number;
}

export interface IconNote {
  status: 'pending' | 'approved' | 'adjust';
  comment: string;
}

export interface BoardIconSpec {
  boardId: BoardId;
  appId: AppIconId;
  title: string;
  rationale: string;
  geometry: string;
  palette: Array<{ name: string; hex: string }>;
  contrastNote: string;
  batch?: BatchId;
}

export interface ConceptBoard {
  id: BoardId;
  number: string;
  name: string;
  subtitle: string;
  summary: string;
  referenceBasis: string;
  containerLanguage: string;
  colorStrategy: string;
  bestFor: string;
  strokeProfile: string;
  keylineLabel: string;
  specs: Record<CoreAppIconId, BoardIconSpec>;
}

export interface BatchGroup {
  id: BatchId;
  number: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  description: string;
  appIds: AppIconId[];
}

export const HANDOFF_BASE_INFO = {
  totalApps: 236,
  automaticApps: 231,
  manualPendingApps: 5,
  totalComponents: 1089,
  device: 'Samsung Galaxy A34 5G (SM-A346M)',
  androidVersion: 'Android 16',
  launcher: 'GO Launcher',
  pngEdge: 1024,
  drawableDir: 'res/drawable-nodpi/',
  manualPendingNames: [
    'Glaze',
    'Fita Dobrada',
    'Forma Nítida',
    'Minimo',
    'Moranguinho Clássica — Ícones',
  ],
  nextBatchQueue: [
    { name: 'Configurações', pngFilename: 'ic_configuracoes.png', packageName: 'com.android.settings' },
    { name: 'Contatos', pngFilename: 'ic_contatos.png', packageName: 'com.samsung.android.app.contacts' },
    { name: 'Notas', pngFilename: 'ic_samsung_notes.png', packageName: 'com.samsung.android.app.notes' },
    { name: 'Google Fotos', pngFilename: 'ic_google_fotos.png', packageName: 'com.google.android.apps.photos' },
    { name: 'Spotify Kids / Música', pngFilename: 'ic_samsung_music.png', packageName: 'com.sec.android.app.music' },
    { name: 'Calculadora / Gravação', pngFilename: 'ic_gravador_de_voz.png', packageName: 'com.sec.android.app.voicenote' },
  ],
};

export const CORE_APP_IDS: CoreAppIconId[] = [
  'camera',
  'music',
  'messages',
  'maps',
  'weather',
  'calendar',
];

export const BATCH1_APP_IDS: Batch1AppIconId[] = [
  'clock',
  'calculator',
  'gallery',
  'folder',
  'phone',
  'mail',
];

export const BATCH2_APP_IDS: Batch2AppIconId[] = [
  'instagram',
  'telegram',
  'youtube',
  'chrome',
  'drive',
  'playstore',
];

export const APP_SPECS: AppSpec[] = [
  // Lote 00 — Base Conceitual aprovada
  {
    id: 'camera',
    name: 'Câmera',
    reference: 'Samsung Câmera',
    category: 'Sistema',
    primaryGeometry: 'Círculos concêntricos',
    batch: 'lote-00',
    resourceName: 'ic_camera',
    pngFilename: 'ic_camera.png',
    packageName: 'com.sec.android.app.camera',
    componentCount: 3,
  },
  {
    id: 'music',
    name: 'Spotify',
    reference: 'Streaming de áudio',
    category: 'Mídia',
    primaryGeometry: 'Arcos paralelos',
    batch: 'lote-00',
    resourceName: 'ic_spotify',
    pngFilename: 'ic_spotify.png',
    packageName: 'com.spotify.music',
    componentCount: 5,
  },
  {
    id: 'messages',
    name: 'WhatsApp',
    reference: 'Mensagens',
    category: 'Comunicação',
    primaryGeometry: 'Silhueta tangente',
    batch: 'lote-00',
    resourceName: 'ic_whatsapp',
    pngFilename: 'ic_whatsapp.png',
    packageName: 'com.whatsapp',
    componentCount: 48,
  },
  {
    id: 'maps',
    name: 'Maps',
    reference: 'Google Maps',
    category: 'Navegação',
    primaryGeometry: 'Tangência e eixos',
    batch: 'lote-00',
    resourceName: 'ic_google_maps',
    pngFilename: 'ic_google_maps.png',
    packageName: 'com.google.android.apps.maps',
    componentCount: 9,
  },
  {
    id: 'weather',
    name: 'Clima',
    reference: 'Samsung Clima',
    category: 'Utilidade',
    primaryGeometry: 'Base horizontal exata',
    batch: 'lote-00',
    resourceName: 'ic_clima',
    pngFilename: 'ic_clima.png',
    packageName: 'com.sec.android.daemonapp',
    componentCount: 3,
  },
  {
    id: 'calendar',
    name: 'Calendário',
    reference: 'Samsung Calendário',
    category: 'Produtividade',
    primaryGeometry: 'Alinhamento modular',
    batch: 'lote-00',
    resourceName: 'ic_calendario',
    pngFilename: 'ic_calendario.png',
    packageName: 'com.samsung.android.calendar',
    componentCount: 4,
  },
  // Lote 01 — Expansão na direção aprovada (Vidro Fosco)
  {
    id: 'clock',
    name: 'Relógio',
    reference: 'Samsung Relógio',
    category: 'Sistema',
    primaryGeometry: 'Setor angular exato',
    batch: 'lote-01',
    resourceName: 'ic_relogio',
    pngFilename: 'ic_relogio.png',
    packageName: 'com.sec.android.app.clockpackage',
    componentCount: 8,
  },
  {
    id: 'calculator',
    name: 'Calculadora',
    reference: 'Samsung Calculadora',
    category: 'Utilidade',
    primaryGeometry: 'Sobreposição ortogonal',
    batch: 'lote-01',
    resourceName: 'ic_calculadora',
    pngFilename: 'ic_calculadora.png',
    packageName: 'com.sec.android.app.popupcalculator',
    componentCount: 1,
  },
  {
    id: 'gallery',
    name: 'Galeria',
    reference: 'Samsung Galeria',
    category: 'Mídia',
    primaryGeometry: 'Triângulos tangentes',
    batch: 'lote-01',
    resourceName: 'ic_galeria',
    pngFilename: 'ic_galeria.png',
    packageName: 'com.sec.android.gallery3d',
    componentCount: 6,
  },
  {
    id: 'folder',
    name: 'Meus Arquivos',
    reference: 'Gerenciador Samsung',
    category: 'Sistema',
    primaryGeometry: 'Inclinação paralela',
    batch: 'lote-01',
    resourceName: 'ic_meus_arquivos',
    pngFilename: 'ic_meus_arquivos.png',
    packageName: 'com.sec.android.app.myfiles',
    componentCount: 8,
  },
  {
    id: 'phone',
    name: 'Telefone',
    reference: 'Discador Samsung',
    category: 'Comunicação',
    primaryGeometry: 'Curvas Bézier simétricas',
    batch: 'lote-01',
    resourceName: 'ic_telefone',
    pngFilename: 'ic_telefone.png',
    packageName: 'com.samsung.android.dialer',
    componentCount: 1,
  },
  {
    id: 'mail',
    name: 'Gmail',
    reference: 'Google Mail',
    category: 'Comunicação',
    primaryGeometry: 'Fita M e aba simétrica',
    batch: 'lote-01',
    resourceName: 'ic_gmail',
    pngFilename: 'ic_gmail.png',
    packageName: 'com.google.android.gm',
    componentCount: 10,
  },
  // Lote 02 — Social, Mídia e Google
  {
    id: 'instagram',
    name: 'Instagram',
    reference: 'Instagram',
    category: 'Social',
    primaryGeometry: 'Superelipse e aro concêntrico',
    batch: 'lote-02',
    resourceName: 'ic_instagram',
    pngFilename: 'ic_instagram.png',
    packageName: 'com.instagram.android',
    componentCount: 1,
  },
  {
    id: 'telegram',
    name: 'Telegram',
    reference: 'Telegram',
    category: 'Comunicação',
    primaryGeometry: 'Círculo e avião facetado',
    batch: 'lote-02',
    resourceName: 'ic_telegram',
    pngFilename: 'ic_telegram.png',
    packageName: 'org.telegram.messenger',
    componentCount: 1,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    reference: 'YouTube',
    category: 'Mídia',
    primaryGeometry: 'Placa arredondada e triângulo',
    batch: 'lote-02',
    resourceName: 'ic_youtube',
    pngFilename: 'ic_youtube.png',
    packageName: 'com.google.android.youtube',
    componentCount: 1,
  },
  {
    id: 'chrome',
    name: 'Chrome',
    reference: 'Google Chrome',
    category: 'Navegação',
    primaryGeometry: 'Três setores de 120°',
    batch: 'lote-02',
    resourceName: 'ic_chrome',
    pngFilename: 'ic_chrome.png',
    packageName: 'com.android.chrome',
    componentCount: 1,
  },
  {
    id: 'drive',
    name: 'Drive',
    reference: 'Google Drive',
    category: 'Produtividade',
    primaryGeometry: 'Fitas paralelas triangulares',
    batch: 'lote-02',
    resourceName: 'ic_google_drive',
    pngFilename: 'ic_google_drive.png',
    packageName: 'com.google.android.apps.docs',
    componentCount: 1,
  },
  {
    id: 'playstore',
    name: 'Play Store',
    reference: 'Google Play',
    category: 'Sistema',
    primaryGeometry: 'Triângulo geométrico 4 cores',
    batch: 'lote-02',
    resourceName: 'ic_play_store',
    pngFilename: 'ic_play_store.png',
    packageName: 'com.android.vending',
    componentCount: 1,
  },
];

export const BATCH_GROUPS: BatchGroup[] = [
  {
    id: 'lote-02',
    number: 'Lote 02',
    title: 'Social, vídeo e Google',
    subtitle: '6 novos ícones prontos para exportação APK (Vidro Fosco)',
    statusLabel: 'Incluído no pacote APK',
    description:
      'Construídos automaticamente seguindo a direção Vidro Fosco aprovada, já integrados ao gerador ZIP do projeto Android + GitHub Actions.',
    appIds: BATCH2_APP_IDS,
  },
  {
    id: 'lote-01',
    number: 'Lote 01',
    title: 'Sistema e comunicação',
    subtitle: '6 ícones mapeados à base oficial (Vidro Fosco)',
    statusLabel: 'Incluído no pacote APK',
    description:
      'Nomes de recurso (ic_*.png) e exportação PNG transparente em 1024 × 1024 px alinhados ao contrato do GO Launcher 3.42.',
    appIds: BATCH1_APP_IDS,
  },
  {
    id: 'lote-00',
    number: 'Lote 00',
    title: 'Base aprovada',
    subtitle: '6 ícones originais da Prancha 01',
    statusLabel: 'Aprovado',
    description:
      'Vinculados aos pacotes exatos da sua lista (Câmera, Spotify, WhatsApp, Maps, Clima e Calendário) e incluídos no pacote APK.',
    appIds: CORE_APP_IDS,
  },
];

export const FOSCO_FULL_SPECS: Record<AppIconId, BoardIconSpec> = {
  camera: {
    boardId: 'fosco',
    appId: 'camera',
    batch: 'lote-00',
    title: 'Câmera',
    rationale:
      'Corpo superelíptico azul-cobalto vibrante, aba superior em vidro fosco projetada simetricamente, anel óptico branco concêntrico e ponto de flash preciso.',
    geometry: 'Superelipse 72×64 (n = 4,6) · 4 círculos concêntricos em (54, 56)',
    palette: [
      { name: 'Cobalto Vivo', hex: '#2563EB' },
      { name: 'Vidro Fosco', hex: '#DCE3EC' },
      { name: 'Ótica Clara', hex: '#93C5FD' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'Excelente leitura sobre papéis escuros e claros graças ao anel interno sólido.',
  },
  music: {
    boardId: 'fosco',
    appId: 'music',
    batch: 'lote-00',
    title: 'Spotify',
    rationale:
      'Disco esmeralda principal atravessado lateralmente por um aro acústico translúcido fosco deslocado. Três arcos brancos perfeitamente paralelos trazem a inclinação de -8°.',
    geometry: 'Disco principal r = 33 em (48, 57) · camada fosca r = 30 em (63, 49)',
    palette: [
      { name: 'Esmeralda', hex: '#1DB954' },
      { name: 'Vidro Fosco', hex: '#D8E3DF' },
      { name: 'Verde Fundo', hex: '#15803D' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'A espessura dos arcos mantém separação limpa até 24 px.',
  },
  messages: {
    boardId: 'fosco',
    appId: 'messages',
    batch: 'lote-00',
    title: 'WhatsApp',
    rationale:
      'Cartão traseiro verde-esmeralda com cauda tangente e balão frontal em vidro fosco translúcido emoldurando o monofone simétrico.',
    geometry: 'Balão principal 56×46 + plano frontal translúcido 58×46 · cauda tangente',
    palette: [
      { name: 'Esmeralda', hex: '#16A34A' },
      { name: 'Menta Viva', hex: '#22C55E' },
      { name: 'Vidro Fosco', hex: '#E5ECE9' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'O monofone sólido mantém reconhecimento instantâneo na interseção fosca.',
  },
  maps: {
    boardId: 'fosco',
    appId: 'maps',
    batch: 'lote-00',
    title: 'Maps',
    rationale:
      'Pino geométrico tangente nas quatro cores do aplicativo apoiado sobre uma base oval de navegação em vidro fosco translúcido.',
    geometry: 'Pino tangente r = 27 em (54, 41) · base fosca em y = 83',
    palette: [
      { name: 'Vermelho', hex: '#EF4444' },
      { name: 'Âmbar', hex: '#F59E0B' },
      { name: 'Cobalto', hex: '#2563EB' },
      { name: 'Esmeralda', hex: '#10B981' },
      { name: 'Vidro Fosco', hex: '#DCE3EC' },
    ],
    contrastNote: 'Furo circular central limpo evita ruído em tamanhos de notificação.',
  },
  weather: {
    boardId: 'fosco',
    appId: 'weather',
    batch: 'lote-00',
    title: 'Clima',
    rationale:
      'Sol circular âmbar-ouro pleno posicionado atrás de uma nuvem arquitetônica em vidro fosco translúcido, com base horizontal rigorosa.',
    geometry: 'Sol r = 20,5 em (66, 39) · nuvem analítica apoiada em y = 77',
    palette: [
      { name: 'Sol Âmbar', hex: '#F59E0B' },
      { name: 'Luz Solar', hex: '#FCD34D' },
      { name: 'Nuvem Fosca', hex: '#E2EBF4' },
      { name: 'Branco Base', hex: '#FFFFFF' },
    ],
    contrastNote: 'Silhueta clara com contraste nítido tanto no claro quanto no escuro.',
  },
  calendar: {
    boardId: 'fosco',
    appId: 'calendar',
    batch: 'lote-00',
    title: 'Calendário',
    rationale:
      'Corpo posterior vermelhão vibrante parcialmente coberto por uma folha frontal deslocada em vidro fosco translúcido e argolas simétricas.',
    geometry: 'Placa traseira 68×56 · folha fosca 60×48 · argolas em x = 36 e x = 63,5',
    palette: [
      { name: 'Vermelhão', hex: '#DC2626' },
      { name: 'Coral', hex: '#F87171' },
      { name: 'Folha Fosca', hex: '#E6EAEF' },
      { name: 'Tinta', hex: '#18181B' },
    ],
    contrastNote: 'Separação tonal entre barra superior e folha garante leitura instantânea.',
  },
  // LOTE 01 — NOVOS ÍCONES
  clock: {
    boardId: 'fosco',
    appId: 'clock',
    batch: 'lote-01',
    title: 'Relógio',
    rationale:
      'Evolução de precisão do relógio da referência System: mostrador circular perfeito em laranja solar vivo, setor translúcido exato em vidro fosco entre 12 h e ~4 h, ponteiros retos alinhados ao centro e pino circular.',
    geometry: 'Círculo externo r = 40 · setor fosco exato (-90° a +40°, r = 34) · ponteiros retos',
    palette: [
      { name: 'Laranja Solar', hex: '#F97316' },
      { name: 'Laranja Fundo', hex: '#EA580C' },
      { name: 'Vidro Fosco', hex: '#E2E8F0' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'A divisão de 130° em vidro fosco preserva leitura cristalina até 24 px.',
  },
  calculator: {
    boardId: 'fosco',
    appId: 'calculator',
    batch: 'lote-01',
    title: 'Calculadora',
    rationale:
      'Corpo superelíptico em grafite-ardósia com os operadores −, × e + rigorosamente alinhados em grade modular, enquanto o botão "=" avança sobre o canto inferior direito em placa de vidro fosco translúcido.',
    geometry: 'Corpo 68×68 em (16, 16) · placa "=" fosca 41×36 em (51, 55) · traços de 4,5 px',
    palette: [
      { name: 'Ardósia', hex: '#334155' },
      { name: 'Ardósia Escura', hex: '#1E293B' },
      { name: 'Vidro Fosco', hex: '#E2E8F0' },
      { name: 'Acento Coral', hex: '#F43F5E' },
    ],
    contrastNote: 'O sinal de igual em coral cria foco imediato sem quebrar a sobriedade.',
  },
  gallery: {
    boardId: 'fosco',
    appId: 'gallery',
    batch: 'lote-01',
    title: 'Galeria',
    rationale:
      'Composição livre de duas montanhas geométricas sobrepostas — inspirada diretamente nas referências — unindo pico frontal framboesa-magenta vibrante a uma montanha traseira em vidro fosco translúcido sob um sol circular puro.',
    geometry: 'Dois triângulos de vértices suaves sobre base reta y = 81 · sol r = 9 em (74, 30)',
    palette: [
      { name: 'Magenta Vivo', hex: '#E11D48' },
      { name: 'Rosa Fundo', hex: '#BE123C' },
      { name: 'Vidro Fosco', hex: '#DCE3EC' },
      { name: 'Branco Solar', hex: '#FFFFFF' },
    ],
    contrastNote: 'A interseção translúcida entre os picos cria profundidade sem sombras difusas.',
  },
  folder: {
    boardId: 'fosco',
    appId: 'folder',
    batch: 'lote-01',
    title: 'Meus Arquivos',
    rationale:
      'Aba traseira em amarelo-ouro luminoso com transição curva suave, sobreposta pelo bolso frontal ligeiramente inclinado em vidro fosco translúcido — evoluindo o dinamismo da pasta de referência com alinhamentos impecáveis.',
    geometry: 'Aba superior reta + bolso frontal inclinado em -8° · base horizontal y = 82',
    palette: [
      { name: 'Ouro Solar', hex: '#EAB308' },
      { name: 'Âmbar', hex: '#CA8A04' },
      { name: 'Vidro Fosco', hex: '#E5EAF0' },
      { name: 'Branco Borda', hex: '#FFFFFF' },
    ],
    contrastNote: 'O filete superior branco separa a aba frontal mesmo sobre papéis claros.',
  },
  phone: {
    boardId: 'fosco',
    appId: 'phone',
    batch: 'lote-01',
    title: 'Telefone',
    rationale:
      'Monofone escultural sem caixa externa em azul-ciano vibrante, atravessado na parte inferior por uma camada diagonal de vidro fosco translúcido que diferencia imediatamente o Discador do WhatsApp verde.',
    geometry: 'Monofone Bézier simétrico em eixo 45° · interseção fosca circular r = 34',
    palette: [
      { name: 'Ciano Vivo', hex: '#0284C7' },
      { name: 'Azul Fundo', hex: '#0369A1' },
      { name: 'Vidro Fosco', hex: '#DCE6EE' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'Silhueta pura com contraste forte em fundos escuros e claros.',
  },
  mail: {
    boardId: 'fosco',
    appId: 'mail',
    batch: 'lote-01',
    title: 'Gmail',
    rationale:
      'Releitura fiel à identidade cromática oficial do Gmail: fita geométrica "M" construída em quatro cores puras (vermelho, azul, verde e âmbar) suavemente envolta por um envelope central translúcido de vidro fosco.',
    geometry: 'Fita simétrica 78×58 em (15, 25) · vértice central em (54, 57) · raios exatos',
    palette: [
      { name: 'Vermelho Gmail', hex: '#EA4335' },
      { name: 'Azul Gmail', hex: '#4285F4' },
      { name: 'Verde Gmail', hex: '#34A853' },
      { name: 'Âmbar Gmail', hex: '#FBBC04' },
      { name: 'Vidro Fosco', hex: '#E6EBF2' },
    ],
    contrastNote: 'O "M" multicolor mantém reconhecimento instantâneo em 24 px.',
  },
  // LOTE 02 — NOVOS ÍCONES
  instagram: {
    boardId: 'fosco',
    appId: 'instagram',
    batch: 'lote-02',
    title: 'Instagram',
    rationale:
      'Superelipse com gradiente oficial âmbar–magenta–violeta, plano translúcido diagonal em vidro fosco, moldura branca concêntrica e ponto de flash alinhado.',
    geometry: 'Superelipse 78×78 (n = 4,6) · lente r = 12,5 em (54, 54)',
    palette: [
      { name: 'Âmbar', hex: '#F59E0B' },
      { name: 'Rosa Vivo', hex: '#EC4899' },
      { name: 'Violeta', hex: '#7C3AED' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'Aro interno branco preserva clareza imediata até 24 px.',
  },
  telegram: {
    boardId: 'fosco',
    appId: 'telegram',
    batch: 'lote-02',
    title: 'Telegram',
    rationale:
      'Disco circular azul-céu atravessado por um plano fosco curvo superior direito emoldurando o avião de papel facetado com dobra interna tonal.',
    geometry: 'Disco r = 41 em (54, 54) · avião poligonal em coordenadas exatas',
    palette: [
      { name: 'Céu Vivo', hex: '#38BDF8' },
      { name: 'Ciano Fundo', hex: '#0284C7' },
      { name: 'Vidro Fosco', hex: '#E0F2FE' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'A dobra inferior do avião mantém profundidade limpa.',
  },
  youtube: {
    boardId: 'fosco',
    appId: 'youtube',
    batch: 'lote-02',
    title: 'YouTube',
    rationale:
      'Placa horizontal arredondada vermelho vivo dividida por um plano lateral translúcido em vidro fosco e triângulo play opticamente centralizado.',
    geometry: 'Corpo 84×60 (rx = 20) · play compensado em +1,8 px no eixo X',
    palette: [
      { name: 'Vermelho Vivo', hex: '#FF1A1A' },
      { name: 'Carmesim', hex: '#DC2626' },
      { name: 'Vidro Fosco', hex: '#FEE2E2' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
    contrastNote: 'Alto contraste tanto no tema claro quanto no escuro.',
  },
  chrome: {
    boardId: 'fosco',
    appId: 'chrome',
    batch: 'lote-02',
    title: 'Chrome',
    rationale:
      'Círculo perfeito dividido em três setores exatos de 120° nas cores oficiais, faixa sutil de vidro fosco no quadrante superior e núcleo azul concêntrico.',
    geometry: 'Círculo r = 41 · tangentes exatas a −90°, 30° e 150° · núcleo r = 14,2',
    palette: [
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Âmbar', hex: '#FBBC04' },
      { name: 'Verde', hex: '#34A853' },
      { name: 'Azul Core', hex: '#2563EB' },
    ],
    contrastNote: 'Anel branco de 4,8 px separa nitidamente o centro azul.',
  },
  drive: {
    boardId: 'fosco',
    appId: 'drive',
    batch: 'lote-02',
    title: 'Drive',
    rationale:
      'Triângulo geométrico construído com fitas paralelas em verde, azul, âmbar e vermelho, unificado por um plano frontal translúcido em vidro fosco.',
    geometry: 'Base horizontal y = 80 · fitas inclinadas em ±60° · vértices suaves',
    palette: [
      { name: 'Verde Drive', hex: '#34A853' },
      { name: 'Azul Drive', hex: '#2563EB' },
      { name: 'Âmbar Drive', hex: '#FBBC04' },
      { name: 'Vermelho', hex: '#EA4335' },
    ],
    contrastNote: 'Abertura central limpa impede borrão em 24 px.',
  },
  playstore: {
    boardId: 'fosco',
    appId: 'playstore',
    batch: 'lote-02',
    title: 'Play Store',
    rationale:
      'Triângulo apontado à direita com cantos suaves dividido nas quatro facetas cromáticas oficiais e brilho diagonal em vidro fosco sobre a ponta.',
    geometry: 'Triângulo 66×76 com raios suaves · interseção diagonal simétrica',
    palette: [
      { name: 'Ciano Play', hex: '#0284C7' },
      { name: 'Verde Play', hex: '#22C55E' },
      { name: 'Âmbar Play', hex: '#FBBC04' },
      { name: 'Coral Play', hex: '#EA4335' },
    ],
    contrastNote: 'Silhueta solta com leitura instantânea sobre qualquer papel.',
  },
};

export const CONCEPT_BOARDS: ConceptBoard[] = [
  {
    id: 'fosco',
    number: '01',
    name: 'Vidro Fosco',
    subtitle: 'Silhuetas livres com planos translúcidos sobrepostos',
    summary:
      'Direção aprovada para o pacote completo. Nenhum ícone é aprisionado em caixa uniforme: cada peça combina uma forma geométrica saturada com uma camada translúcida fosca calibrada.',
    referenceBasis: 'Inspirado em System e Games (sobreposição fosca)',
    containerLanguage: 'Silhueta livre sem contêiner genérico',
    colorStrategy: 'Cor primária saturada + plano translúcido neutro/branco',
    bestFor: 'Direção escolhida para produção controlada em lotes',
    strokeProfile: 'Sem contornos pesados · filete especular mínimo (0,8 px)',
    keylineLabel: 'Eixo central (54, 54) · área óptica r = 38',
    specs: {
      camera: FOSCO_FULL_SPECS.camera,
      music: FOSCO_FULL_SPECS.music,
      messages: FOSCO_FULL_SPECS.messages,
      maps: FOSCO_FULL_SPECS.maps,
      weather: FOSCO_FULL_SPECS.weather,
      calendar: FOSCO_FULL_SPECS.calendar,
    },
  },
  {
    id: 'dobra',
    number: '02',
    name: 'Dobra Expressiva',
    subtitle: 'Silhuetas soltas com facetas de papel e vincos limpos',
    summary:
      'Alternativa preservada no arquivo de conceito: formas livres vibrantes com dois planos tonais divididos por vincos geométricos retos.',
    referenceBasis: 'Inspirado em Social (dobras sutis e silhuetas livres)',
    containerLanguage: 'Forma própria do aplicativo, zero caixa repetida',
    colorStrategy: 'Cores puras divididas por um único eixo de luz/sombra tonal',
    bestFor: 'Referência histórica do estudo inicial',
    strokeProfile: 'Sem contornos externos · bordas geométricas vivas',
    keylineLabel: 'Eixo de dobra simétrico (0° ou 45°)',
    specs: {
      camera: {
        boardId: 'dobra',
        appId: 'camera',
        title: 'Câmera',
        rationale:
          'Corpo horizontal macio dividido em duas facetas cinza-claro, faixa superior grafite com acento cromático discreto e lente concêntrica proeminente.',
        geometry: 'Corpo 80×62 (r = 16) · faixa superior reta · lente central r = 21',
        palette: [
          { name: 'Grafite', hex: '#1F2937' },
          { name: 'Alumínio', hex: '#E5E7EB' },
          { name: 'Cobalto', hex: '#2563EB' },
          { name: 'Acento Coral', hex: '#F43F5E' },
        ],
        contrastNote: 'Equilíbrio claro-escuro que funciona bem em qualquer papel de parede.',
      },
      music: {
        boardId: 'dobra',
        appId: 'music',
        title: 'Spotify',
        rationale:
          'Disco circular esmeralda dividido diagonalmente (45°) em duas facetas verdes harmônicas com três arcos brancos concêntricos.',
        geometry: 'Círculo perfeito r = 42 · dobra diagonal exata · 3 arcos paralelos',
        palette: [
          { name: 'Verde Vivo', hex: '#22C55E' },
          { name: 'Esmeralda', hex: '#16A34A' },
          { name: 'Floresta', hex: '#15803D' },
          { name: 'Branco Puro', hex: '#FFFFFF' },
        ],
        contrastNote: 'Divisão tonal suave valoriza o formato redondo sem poluir os arcos.',
      },
      messages: {
        boardId: 'dobra',
        appId: 'messages',
        title: 'WhatsApp',
        rationale:
          'Balão de fala tangente livre com dobra vertical central e monofone branco equilibrado cruzando os dois tons de verde.',
        geometry: 'Balão externo r = 37 · vinco vertical em x = 55 · cauda tangente',
        palette: [
          { name: 'Verde Claro', hex: '#22C55E' },
          { name: 'Verde Folha', hex: '#16A34A' },
          { name: 'Branco Puro', hex: '#FFFFFF' },
          { name: 'Sombra Verde', hex: '#14532D' },
        ],
        contrastNote: 'Reconhecimento imediato pela silhueta clássica.',
      },
      maps: {
        boardId: 'dobra',
        appId: 'maps',
        title: 'Maps',
        rationale:
          'Base dobrada em duas folhas simétricas com via amarela contínua, coroada pelo pino vermelhão geométrico no eixo vertical.',
        geometry: 'Base dobrada simétrica · pino tangente r = 22 em (54, 41)',
        palette: [
          { name: 'Vermelho', hex: '#EA4335' },
          { name: 'Âmbar', hex: '#FBBF24' },
          { name: 'Esmeralda', hex: '#10B981' },
          { name: 'Cobalto', hex: '#2563EB' },
        ],
        contrastNote: 'Contexto cartográfico claro sem linhas minúsculas.',
      },
      weather: {
        boardId: 'dobra',
        appId: 'weather',
        title: 'Clima',
        rationale:
          'Sol amarelo pleno com faceta sutil + nuvem geométrica branca cortada por faixa inferior azul-céu reta.',
        geometry: 'Sol r = 20,5 em (65, 39) · nuvem sobre base reta y = 77',
        palette: [
          { name: 'Sol Ouro', hex: '#FACC15' },
          { name: 'Âmbar', hex: '#F59E0B' },
          { name: 'Nuvem Branca', hex: '#FFFFFF' },
          { name: 'Céu Sombra', hex: '#BAE6FD' },
        ],
        contrastNote: 'Silhueta reconhecível até 20 px.',
      },
      calendar: {
        boardId: 'dobra',
        appId: 'calendar',
        title: 'Calendário',
        rationale:
          'Folha modular branca com aba inferior direita dobrada em coral claro e cabeçalho vermelhão dividido por vinco.',
        geometry: 'Bloco 72×68 (r = 16) · dobra diagonal no canto inferior direito',
        palette: [
          { name: 'Vermelhão', hex: '#DC2626' },
          { name: 'Coral Dobra', hex: '#FCA5A5' },
          { name: 'Papel', hex: '#FFFFFF' },
          { name: 'Grafite', hex: '#18181B' },
        ],
        contrastNote: 'A dobra comunica imediatamente a página virada.',
      },
    },
  },
  {
    id: 'poliedro',
    number: '03',
    name: 'Poliedro Tonal',
    subtitle: 'Octógonos macios facetados com disciplina Material 3',
    summary:
      'Alternativa preservada no arquivo de conceito: octógonos regulares tangentes com aro facetado sutil emoldurando símbolos centrais.',
    referenceBasis: 'Inspirado em Aplicativos (molduras octogonais)',
    containerLanguage: 'Octógono regular tangente (r = 46, canto r = 10,5)',
    colorStrategy: 'Aro facetado tonal emoldurando núcleo de cor viva',
    bestFor: 'Referência histórica do estudo inicial',
    strokeProfile: 'Aro facetado bicolor limpo · interior sem ruído',
    keylineLabel: 'Octógono r = 46 · núcleo seguro r = 34',
    specs: {
      camera: {
        boardId: 'poliedro',
        appId: 'camera',
        title: 'Câmera',
        rationale:
          'Octógono regular grafite com moldura interna facetada e objetiva concêntrica azul-cobalto.',
        geometry: 'Octógono r = 46 · lente central com 4 círculos concêntricos',
        palette: [
          { name: 'Grafite', hex: '#1E293B' },
          { name: 'Ardósia', hex: '#334155' },
          { name: 'Cobalto', hex: '#3B82F6' },
          { name: 'Coral', hex: '#F43F5E' },
        ],
        contrastNote: 'Rigor geométrico de instrumento fotográfico.',
      },
      music: {
        boardId: 'poliedro',
        appId: 'music',
        title: 'Spotify',
        rationale:
          'Octógono verde-floresta emoldurando disco interno esmeralda com três arcos brancos paralelos.',
        geometry: 'Octógono r = 46 · disco interno r = 30,5',
        palette: [
          { name: 'Verde Profundo', hex: '#14532D' },
          { name: 'Esmeralda', hex: '#1DB954' },
          { name: 'Menta', hex: '#86EFAC' },
          { name: 'Branco Puro', hex: '#FFFFFF' },
        ],
        contrastNote: 'Harmonia preservada sobre fundos coloridos.',
      },
      messages: {
        boardId: 'poliedro',
        appId: 'messages',
        title: 'WhatsApp',
        rationale:
          'Octógono macio verde-folha abrigando balão branco centralizado com monofone verde puro.',
        geometry: 'Octógono r = 46 · balão tangente interno r = 24,5',
        palette: [
          { name: 'Verde Folha', hex: '#16A34A' },
          { name: 'Verde Claro', hex: '#22C55E' },
          { name: 'Branco Puro', hex: '#FFFFFF' },
          { name: 'Pinheiro', hex: '#14532D' },
        ],
        contrastNote: 'Alto contraste figura-fundo.',
      },
      maps: {
        boardId: 'poliedro',
        appId: 'maps',
        title: 'Maps',
        rationale:
          'Octógono porcelana com vias ortogonais discretas destacando o pino colorido central.',
        geometry: 'Octógono r = 46 · pino tangente r = 19,5 em (54, 45)',
        palette: [
          { name: 'Porcelana', hex: '#F8FAFC' },
          { name: 'Gelo Faceta', hex: '#E2E8F0' },
          { name: 'Cobalto', hex: '#2563EB' },
          { name: 'Vermelho', hex: '#EF4444' },
          { name: 'Âmbar', hex: '#F59E0B' },
        ],
        contrastNote: 'Base porcelana ilumina a grade sem parecer apagada.',
      },
      weather: {
        boardId: 'poliedro',
        appId: 'weather',
        title: 'Clima',
        rationale:
          'Octógono azul-céu com aro cobalto acolhendo sol amarelo-ouro e nuvem branca horizontal.',
        geometry: 'Octógono r = 46 · sol r = 15,5 · nuvem com base y = 70',
        palette: [
          { name: 'Céu Vivo', hex: '#0EA5E9' },
          { name: 'Cobalto', hex: '#1D4ED8' },
          { name: 'Sol Ouro', hex: '#FACC15' },
          { name: 'Branco Puro', hex: '#FFFFFF' },
        ],
        contrastNote: 'Clareza preservada em 24 px.',
      },
      calendar: {
        boardId: 'poliedro',
        appId: 'calendar',
        title: 'Calendário',
        rationale:
          'Octógono vermelhão com faceta inferior emoldurando folha branca modular e numeral 20 limpo.',
        geometry: 'Octógono r = 46 · folha modular 52×50',
        palette: [
          { name: 'Vermelhão', hex: '#DC2626' },
          { name: 'Vinho', hex: '#991B1B' },
          { name: 'Branco', hex: '#FFFFFF' },
          { name: 'Tinta', hex: '#18181B' },
        ],
        contrastNote: 'Destaque claro da data sem sobrecarregar o centro.',
      },
    },
  },
];

export const QUALITY_CRITERIA = [
  {
    number: '01',
    title: 'Geometria exata',
    description:
      'Círculos construídos como primitivas puras, setores angulares exatos, retas verdadeiras e simetria calculada por coordenadas.',
  },
  {
    number: '02',
    title: 'Identidade preservada',
    description:
      'Cada aplicativo do lote preserva seus códigos cromáticos e simbólicos (como o M do Gmail), reinterpretados em Vidro Fosco.',
  },
  {
    number: '03',
    title: 'Contrato de entrega',
    description:
      'Exportação direta em PNG 1024 × 1024 px com transparência e nomenclatura exata `ic_*.png` da sua base oficial.',
  },
  {
    number: '04',
    title: 'Harmonia acumulada',
    description:
      'Todo novo lote é comparado diretamente aos anteriores na grade de tela inicial antes de avançar para a próxima fila.',
  },
];

export function getBoardById(id: BoardId): ConceptBoard {
  return CONCEPT_BOARDS.find((b) => b.id === id) ?? CONCEPT_BOARDS[0];
}

export function getAppById(id: AppIconId): AppSpec {
  return APP_SPECS.find((a) => a.id === id) ?? APP_SPECS[0];
}

export function getIconSpec(boardId: BoardId, appId: AppIconId): BoardIconSpec {
  if (boardId === 'fosco') {
    return FOSCO_FULL_SPECS[appId];
  }
  const board = getBoardById(boardId);
  if (appId in board.specs) {
    return board.specs[appId as CoreAppIconId];
  }
  return FOSCO_FULL_SPECS[appId];
}
