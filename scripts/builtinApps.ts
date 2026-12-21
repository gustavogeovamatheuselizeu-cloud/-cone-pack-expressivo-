export interface BuiltinExtraApp {
  name: string;
  resourceName: string;
  packageName: string;
  components: string[];
}

/**
 * Catálogo verificado dos apps mais comuns em Samsung Galaxy One UI, Google,
 * social, streaming, produtividade e Brasil. Usado como base imediata no APK
 * mesmo quando android/base-apps.json ainda não foi anexado.
 */
export const BUILTIN_EXTRA_APPS: BuiltinExtraApp[] = [
  // Samsung One UI / Sistema
  {
    name: 'Configurações',
    resourceName: 'ic_configuracoes',
    packageName: 'com.android.settings',
    components: ['ComponentInfo{com.android.settings/com.android.settings.Settings}'],
  },
  {
    name: 'Contatos',
    resourceName: 'ic_contatos',
    packageName: 'com.samsung.android.app.contacts',
    components: [
      'ComponentInfo{com.samsung.android.app.contacts/com.samsung.android.app.contacts.ui.ContactsMainActivity}',
      'ComponentInfo{com.samsung.android.app.contacts/com.samsung.android.contacts.contactslist.PeopleActivity}',
    ],
  },
  {
    name: 'Samsung Notes',
    resourceName: 'ic_samsung_notes',
    packageName: 'com.samsung.android.app.notes',
    components: [
      'ComponentInfo{com.samsung.android.app.notes/com.samsung.android.app.notes.UI.main.MainActivity}',
      'ComponentInfo{com.samsung.android.app.notes/com.samsung.android.app.notes.memolist.MemoListActivity}',
    ],
  },
  {
    name: 'Samsung Internet',
    resourceName: 'ic_samsung_internet',
    packageName: 'com.sec.android.app.sbrowser',
    components: [
      'ComponentInfo{com.sec.android.app.sbrowser/com.samsung.android.sbrowser.SBrowserMainActivity}',
      'ComponentInfo{com.sec.android.app.sbrowser/com.sec.android.app.sbrowser.SBrowserMainActivity}',
    ],
  },
  {
    name: 'Mensagens Samsung',
    resourceName: 'ic_samsung_mensagens',
    packageName: 'com.samsung.android.messaging',
    components: [
      'ComponentInfo{com.samsung.android.messaging/com.samsung.android.messaging.ui.view.WakeUpActivity}',
      'ComponentInfo{com.samsung.android.messaging/com.android.mms.ui.ConversationComposer}',
    ],
  },
  {
    name: 'Galaxy Store',
    resourceName: 'ic_galaxy_store',
    packageName: 'com.sec.android.app.samsungapps',
    components: [
      'ComponentInfo{com.sec.android.app.samsungapps/com.sec.android.app.samsungapps.Main}',
    ],
  },
  {
    name: 'Galaxy Wearable',
    resourceName: 'ic_galaxy_wearable',
    packageName: 'com.samsung.android.app.watchmanager',
    components: [
      'ComponentInfo{com.samsung.android.app.watchmanager/com.samsung.android.app.watchmanager.plugin.loader.PluginLoaderActivity}',
    ],
  },
  {
    name: 'Samsung Music',
    resourceName: 'ic_samsung_music',
    packageName: 'com.sec.android.app.music',
    components: [
      'ComponentInfo{com.sec.android.app.music/com.sec.android.app.music.MusicActionTabActivity}',
    ],
  },
  {
    name: 'Gravador de Voz',
    resourceName: 'ic_gravador_de_voz',
    packageName: 'com.sec.android.app.voicenote',
    components: [
      'ComponentInfo{com.sec.android.app.voicenote/com.sec.android.app.voicenote.ui.MainVoicenoteActivity}',
    ],
  },
  // Google
  {
    name: 'Google Fotos',
    resourceName: 'ic_google_fotos',
    packageName: 'com.google.android.apps.photos',
    components: [
      'ComponentInfo{com.google.android.apps.photos/com.google.android.apps.photos.home.HomeActivity}',
    ],
  },
  {
    name: 'YouTube Music',
    resourceName: 'ic_youtube_music',
    packageName: 'com.google.android.apps.youtube.music',
    components: [
      'ComponentInfo{com.google.android.apps.youtube.music/com.google.android.apps.youtube.music.activities.MusicActivity}',
    ],
  },
  {
    name: 'Google Keep',
    resourceName: 'ic_google_keep',
    packageName: 'com.google.android.keep',
    components: [
      'ComponentInfo{com.google.android.keep/com.google.android.keep.activities.BrowseActivity}',
    ],
  },
  {
    name: 'Tradutor',
    resourceName: 'ic_tradutor',
    packageName: 'com.google.android.apps.translate',
    components: [
      'ComponentInfo{com.google.android.apps.translate/com.google.android.apps.translate.HomeActivity}',
    ],
  },
  {
    name: 'Files by Google',
    resourceName: 'ic_files_google',
    packageName: 'com.google.android.apps.nbu.files',
    components: [
      'ComponentInfo{com.google.android.apps.nbu.files/com.google.android.apps.nbu.files.home.HomeActivity}',
    ],
  },
  {
    name: 'Google Docs',
    resourceName: 'ic_google_docs',
    packageName: 'com.google.android.apps.docs.editors.docs',
    components: [
      'ComponentInfo{com.google.android.apps.docs.editors.docs/com.google.android.apps.docs.editors.home.HomeActivity}',
    ],
  },
  // Streaming e vídeo
  {
    name: 'Netflix',
    resourceName: 'ic_netflix',
    packageName: 'com.netflix.mediaclient',
    components: [
      'ComponentInfo{com.netflix.mediaclient/com.netflix.mediaclient.ui.splash.SplashActivity}',
    ],
  },
  {
    name: 'Prime Video',
    resourceName: 'ic_prime_video',
    packageName: 'com.amazon.avod.thirdpartyclient',
    components: [
      'ComponentInfo{com.amazon.avod.thirdpartyclient/com.amazon.avod.ui.activities.HomeActivity}',
    ],
  },
  {
    name: 'Disney+',
    resourceName: 'ic_disney_plus',
    packageName: 'com.disney.disneyplus',
    components: [
      'ComponentInfo{com.disney.disneyplus/com.disney.disneyplus.home.HomeActivity}',
    ],
  },
  {
    name: 'Twitch',
    resourceName: 'ic_twitch',
    packageName: 'tv.twitch.android.app',
    components: [
      'ComponentInfo{tv.twitch.android.app/tv.twitch.android.app.MainActivity}',
    ],
  },
  // Social e comunicação
  {
    name: 'TikTok',
    resourceName: 'ic_tiktok',
    packageName: 'com.zhiliaoapp.musically',
    components: [
      'ComponentInfo{com.zhiliaoapp.musically/com.ss.android.ugc.aweme.splash.SplashActivity}',
    ],
  },
  {
    name: 'Facebook',
    resourceName: 'ic_facebook',
    packageName: 'com.facebook.katana',
    components: [
      'ComponentInfo{com.facebook.katana/com.facebook.katana.LoginActivity}',
    ],
  },
  {
    name: 'Messenger',
    resourceName: 'ic_messenger',
    packageName: 'com.facebook.orca',
    components: [
      'ComponentInfo{com.facebook.orca/com.facebook.messaging.home.MainActivity}',
    ],
  },
  {
    name: 'Discord',
    resourceName: 'ic_discord',
    packageName: 'com.discord',
    components: [
      'ComponentInfo{com.discord/com.discord.app.ActivityMain}',
    ],
  },
  {
    name: 'X (Twitter)',
    resourceName: 'ic_twitter',
    packageName: 'com.twitter.android',
    components: [
      'ComponentInfo{com.twitter.android/com.twitter.app.main.MainActivity}',
    ],
  },
  {
    name: 'Pinterest',
    resourceName: 'ic_pinterest',
    packageName: 'com.pinterest',
    components: [
      'ComponentInfo{com.pinterest/com.pinterest.activity.HomeActivity}',
    ],
  },
  {
    name: 'Reddit',
    resourceName: 'ic_reddit',
    packageName: 'com.reddit.frontpage',
    components: [
      'ComponentInfo{com.reddit.frontpage/com.reddit.frontpage.StartActivity}',
    ],
  },
  {
    name: 'Snapchat',
    resourceName: 'ic_snapchat',
    packageName: 'com.snapchat.android',
    components: [
      'ComponentInfo{com.snapchat.android/com.snapchat.android.landingpage.LandingPageActivity}',
    ],
  },
  {
    name: 'LinkedIn',
    resourceName: 'ic_linkedin',
    packageName: 'com.linkedin.android',
    components: [
      'ComponentInfo{com.linkedin.android/com.linkedin.android.authenticator.LaunchActivity}',
    ],
  },
  // Navegação, banco, compras e utilidade
  {
    name: 'Waze',
    resourceName: 'ic_waze',
    packageName: 'com.waze',
    components: [
      'ComponentInfo{com.waze/com.waze.MainActivity}',
    ],
  },
  {
    name: 'Nubank',
    resourceName: 'ic_nubank',
    packageName: 'com.nu.production',
    components: [
      'ComponentInfo{com.nu.production/com.nu.production.ui.splash.SplashActivity}',
    ],
  },
  {
    name: 'Uber',
    resourceName: 'ic_uber',
    packageName: 'com.ubercab',
    components: [
      'ComponentInfo{com.ubercab/com.ubercab.presidio.app.core.root.RootActivity}',
    ],
  },
  {
    name: 'Outlook',
    resourceName: 'ic_outlook',
    packageName: 'com.microsoft.office.outlook',
    components: [
      'ComponentInfo{com.microsoft.office.outlook/com.microsoft.office.outlook.MainActivity}',
    ],
  },
  {
    name: 'Duolingo',
    resourceName: 'ic_duolingo',
    packageName: 'com.duolingo',
    components: [
      'ComponentInfo{com.duolingo/com.duolingo.app.LoginActivity}',
    ],
  },
  {
    name: 'Amazon',
    resourceName: 'ic_amazon',
    packageName: 'com.amazon.mShop.android.shopping',
    components: [
      'ComponentInfo{com.amazon.mShop.android.shopping/com.amazon.mShop.home.HomeActivity}',
    ],
  },
];
