'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"version.json": "7247270717cdfe13c90b8b703f402140",
"index.html": "43d9bdc0c521908a04aa53bf2c96a945",
"/": "43d9bdc0c521908a04aa53bf2c96a945",
"main.dart.js": "345c0b4b767ccda8c2d2319761234952",
"flutter.js": "6fef97aeca90b426343ba6c5c9dc5d4a",
"favicon.png": "6342fcfe9c957a447487ac2c5a5c92af",
"icons/Icon-192.png": "a0f04c9b0a753df95cf5bab69ec4d7ae",
"icons/Icon-512.png": "6b56f8bed7570fb08e28e30c2fb75fe6",
"manifest.json": "c7ccd988ca9106b42adca52dbb34f3ba",
"flokk-logo.png": "ff1e39d78a9ae3dc2da9ed17237542a6",
".git/config": "80b1a62c4452a6abfa1538bc1d3079dd",
".git/objects/16/c14b1192de56cc3c76a954106b82bf853cfbef": "564d8680093c545637eb85d07e4838e8",
".git/objects/2f/df4b2e3d848630eb65d9be988785a91b2d5e9f": "0556bc09819b88683359a35d4e2bcc97",
".git/objects/6c/2729535f2c9d6034b307df42ba18052187f708": "c98e15948b6491f7a5e44eca285c487f",
".git/objects/aa/6b90007520a68182bbb7822ab4dee7bf7c0646": "30ea9973c393829d06f2285872380178",
".git/objects/f0/b8bcfd6260009a1f0c12b8e0b17d5d4399d89b": "c233732a36902e65c885012ef7b7aa29",
".git/objects/e8/0c3a2179dadcbbacf7e91e8c6f6201766a27e7": "0ab10c74e5357f36e233e3e845f945b7",
".git/objects/e7/ef44f4c2a7086857f29cee3cd745078b6b1512": "f62cc779f005b419de4a7405d50aa3e5",
".git/objects/70/9be6874fd152af27dbc8fb5c471cf4efb9f45f": "55ba1ac3cc788094506c12bd92c7e901",
".git/objects/12/847c42c80d03fa2fcfe0af1b40b946b7266934": "da19bfb2d54159b2a7b180d4cfc8e4fa",
".git/objects/8e/3a3a25ff80932fc7f53b4ac291b68e0958c6f3": "f1572ccaeee000be2d1cde83cb48d68e",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "4cfb6303dc6340b49beb815581f74d73",
".git/logs/refs/heads/main": "4cfb6303dc6340b49beb815581f74d73",
".git/logs/refs/remotes/origin/main": "e640ad6c259c33ac5bdfdf514cc317e8",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/pre-rebase.sample": "20bbf1f3042fa6396fdabaf09daf66a5",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "4f34813ecbf7eb8785c39010d52bd2de",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/refs/heads/main": "3193c92ca59a28f44911d6bbec6d8f05",
".git/refs/remotes/origin/main": "3193c92ca59a28f44911d6bbec6d8f05",
".git/index": "1b0a33eccc77e4fdfcfc17daee58a9ac",
".git/COMMIT_EDITMSG": "56d7ecfb0abdbaae160e2ca92c77b543",
"assets/AssetManifest.json": "85f58eb28850150de3d7c32b10f59a08",
"assets/NOTICES": "38b9ffaf86be019499d2e17c5af17f2e",
"assets/FontManifest.json": "16733f52be2774d013f77786c9c4900b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/shaders/ink_sparkle.frag": "f8b80e740d33eb157090be4e995febdf",
"assets/AssetManifest.bin": "9fa795ad83fe4c9b26c37b8110d9feae",
"assets/fonts/MaterialIcons-Regular.otf": "f2073992ff0b7debc5fbddb9ca6e020a",
"assets/assets/images/sidebar-bg.png": "4b55bf79e39ba2198cb5d6e5707c945d",
"assets/assets/images/empty-noresult-owl@2x.png": "40b5b202f7e0e57753d9236773911da0",
"assets/assets/images/empty-dashboard-favorites@2x.png": "787901492056c2127e9ba335dd37e688",
"assets/assets/images/google-signin.png": "fb8c0c6eac2db886807917f5e07f0f20",
"assets/assets/images/onboarding-bg.png": "4791033f2a459f9114548dc1b6b434b0",
"assets/assets/images/empty-dashboard-recentActive@2x.png": "542fc21f90985fb4db1443c8d07b7995",
"assets/assets/images/sidebar-logo.png": "579edf8d561ddf5eeabb66fa1df7d51e",
"assets/assets/images/empty-noresult-bg@2x.png": "ca686769bfeaffdd53cef7d683bbaf23",
"assets/assets/images/flokk-logo.svg": "af5e4cdf76639e59c92a449ffdee70df",
"assets/assets/images/empty-dashboard-github@2x.png": "e59706c4a12d18230b3649bf2a94318e",
"assets/assets/images/birds/bird-woodpecker.png": "dc9d57dbd064ed849e0355a957e22866",
"assets/assets/images/birds/bird-pelican.png": "cd655249cd9666db073bea6b19ae6207",
"assets/assets/images/birds/bird-parrot.png": "710b70f54733b459aa0e5ec1df5014c2",
"assets/assets/images/birds/bird-swan.png": "cd355d4596e5fec931673735f2b1fe34",
"assets/assets/images/birds/bird-toucan.png": "eb56271f27dbadc41244e4b154a34f20",
"assets/assets/images/birds/bird-penguin.png": "c58ffa289c3e6ea2d848ff3368054dc0",
"assets/assets/images/birds/bird-peacock.png": "fe8f8fd2adf619881b79d52117c9453f",
"assets/assets/images/birds/bird-hummingbird.png": "4e45fff81f4c92e4e233177b813adc8d",
"assets/assets/images/birds/bird-flamingo.png": "d438ab043b76cf2ec99d50d583f96d4a",
"assets/assets/images/birds/bird-owl.png": "eb9139e50dd5a784fcc0a710ebb2f8ff",
"assets/assets/images/flokk-logo.png": "ff1e39d78a9ae3dc2da9ed17237542a6",
"assets/assets/images/avatars/avatar_fg4.png": "f132daec9ce1ac9bd4fa141592f497fe",
"assets/assets/images/avatars/avatar_bg0.png": "be759fd779727c0debc26403aea3703e",
"assets/assets/images/avatars/avatar_bg1.png": "faacdeea05c4eebceb4dd98c10f1c38f",
"assets/assets/images/avatars/avatar_fg5.png": "bc7f3e27882932b333f01281e97b357c",
"assets/assets/images/avatars/avatar_bg3.png": "97cf7f07eed1c9edd43737ddd6ac0d99",
"assets/assets/images/avatars/avatar_bg2.png": "c7a3bfffa1ac7f2cb7dff58858295b62",
"assets/assets/images/avatars/avatar_fg2.png": "f763fb791d7e3f6254b798e37d904869",
"assets/assets/images/avatars/avatar_bg6.png": "34b5fa753ed31b5ebc48f87aec87ed85",
"assets/assets/images/avatars/avatar_bg7.png": "d13567dbea14f0349c6aa0362d45f606",
"assets/assets/images/avatars/avatar_fg3.png": "145f1e90e568c3839ede6253f1c2036f",
"assets/assets/images/avatars/avatar_fg1.png": "925aced3baa68e7c014c8729b6abb750",
"assets/assets/images/avatars/avatar_bg5.png": "b9f7f24c4a80b40f55f6703e9cecde3a",
"assets/assets/images/avatars/avatar_bg4.png": "4e923fe439f0dde105728e5fdefd6502",
"assets/assets/images/avatars/avatar_fg0.png": "9069dd0e38add4ed86f5b2caeabe328a",
"assets/assets/images/avatars/Camel.png": "0e4b26abb52cd7b7a9273eefa4552084",
"assets/assets/images/avatars/Tiger.png": "fbab001cded99fbb4df5df388e4479b8",
"assets/assets/images/avatars/Monkey.png": "622c40a263eeb3ac3655399f09aae521",
"assets/assets/images/avatars/avatar_bg8.png": "4451287b6cfab53cf190cff043eacfb4",
"assets/assets/images/avatars/Fox.png": "44a0985a6dbd4deecd55c0b24196e855",
"assets/assets/images/avatars/Bear.png": "9521ebca67bda9057693aa50826713d7",
"assets/assets/images/avatars/Giraff.png": "0d24fed2109bb62b2c45d37e3e5f3ee4",
"assets/assets/images/onboarding-birds.png": "8550784e95feacaaf4649f7015246494",
"assets/assets/images/empty-dashboard-twitter@2x.png": "d4b2797eddd812140fa24839c84ad5dc",
"assets/assets/images/flokk-app-logo.png": "7d82d625d201e9a9da3efed692584666",
"assets/assets/images/onboarding-clouds.png": "321cab79c7315c5993f001077afd9619",
"assets/assets/icons/icon-linkout.png": "3acc423f20edc99a3dbf62ba5e8097d0",
"assets/assets/icons/icon-dropdown-open.png": "cbfdafc4eac75dc7b2f56afda8cd38c3",
"assets/assets/icons/icon-address.png": "666e6bed0c564fbbe508d5ece8295ff2",
"assets/assets/icons/icon-checkbox-partial.png": "465831ecde82d80c1c09997f34acbe64",
"assets/assets/icons/icon-star-empty.png": "a84d990e2ab83ca72fde4b4323b72eb3",
"assets/assets/icons/icon-dropdown-close.png": "b16e2abce83d718ba5ce621e2aca0fb8",
"assets/assets/icons/icon-form-addlabel.png": "c077200b73f54b45da09bce4b9deda4a",
"assets/assets/icons/icon-trash.png": "7e9402f97f4049786778fbfe17880674",
"assets/assets/icons/icon-social-like.png": "c9115780c2610930799960d1a30ab2cf",
"assets/assets/icons/icon-search.png": "99cc45be8c4bb59f883c137e4e0ede3f",
"assets/assets/icons/icon-darkmode.png": "e80f9f39eaacca7788f0e2bc76dc2e5c",
"assets/assets/icons/icon-user.png": "48e00b233ef23c48f6e9e69e49d8a2e5",
"assets/assets/icons/icon-previous.png": "3079e703a2bbc53f70d7179f6c7933bd",
"assets/assets/icons/2.0x/icon-linkout.png": "fc07b6c06e44ab25eb12e5b215b83de8",
"assets/assets/icons/2.0x/icon-dropdown-open.png": "0cee498e70f91689b07bf923f2a85e30",
"assets/assets/icons/2.0x/icon-address.png": "a170fd02148d3e69e9c850d0fbcb8f7d",
"assets/assets/icons/2.0x/icon-checkbox-partial.png": "ef3b40f59b54c3131a6f465f966f8fbd",
"assets/assets/icons/2.0x/icon-star-empty.png": "37492a9eadb70144d4a33c7e71272ddd",
"assets/assets/icons/2.0x/icon-dropdown-close.png": "d9a9ac39b3cf3f7b00c033fe82d1c770",
"assets/assets/icons/2.0x/icon-form-addlabel.png": "4fda28615a3a06c4736ef3f662880134",
"assets/assets/icons/2.0x/icon-trash.png": "4ca0913f2794b6264f573bcb8fb30974",
"assets/assets/icons/2.0x/icon-social-like.png": "d7b2a03b4b511649d13abfac0b7526b0",
"assets/assets/icons/2.0x/icon-search.png": "cb582a8d82aeec24c8d2d9fc4bdc1ce5",
"assets/assets/icons/2.0x/icon-darkmode.png": "a7c697aaa4e8cbaa3d5e8a814f49f5c3",
"assets/assets/icons/2.0x/icon-user.png": "3a809888df539050f226d536b13b8802",
"assets/assets/icons/2.0x/icon-previous.png": "19272edd8f645220bb129ad579b59dd3",
"assets/assets/icons/2.0x/icon-checkbox-selected.png": "9538d0807f5f353ab9b9014fbdce02a1",
"assets/assets/icons/2.0x/icon-dashboard.png": "2032f57ecf344f6c5f302fc3f0702c91",
"assets/assets/icons/2.0x/icon-work.png": "f5de1c9ec5e91e78a13d9a00f06ce3a8",
"assets/assets/icons/2.0x/icon-birthday.png": "80ee00a133e804dec7df4860ce3a42a2",
"assets/assets/icons/2.0x/icon-link.png": "e394af8ce667d6acd0e516e512044a5c",
"assets/assets/icons/2.0x/icon-github-active.png": "79caa3125571d173cf79782c70947cde",
"assets/assets/icons/2.0x/icon-close-large.png": "104fbdcd0ff11718ad24962634f22455",
"assets/assets/icons/2.0x/icon-form-delete.png": "de73e7480bcf3fa6e74fa4305128830b",
"assets/assets/icons/2.0x/icon-phone.png": "48a9953a662a5a9c2486a6fa2690ef85",
"assets/assets/icons/2.0x/icon-mail.png": "3df08a929fac0b4d3d548847d4b55a81",
"assets/assets/icons/2.0x/icon-note.png": "15bbbc880b8be4c8c133101c1782c06b",
"assets/assets/icons/2.0x/icon-calendar.png": "498848a7acca387b8eb01cd87e54f26c",
"assets/assets/icons/2.0x/icon-star-filled.png": "449706559b47ad9b0b5f1098a71e5460",
"assets/assets/icons/2.0x/icon-social-star.png": "449706559b47ad9b0b5f1098a71e5460",
"assets/assets/icons/2.0x/icon-label.png": "a1fed6ef377ec7ee281b90d66146b4cd",
"assets/assets/icons/2.0x/icon-twitter-active.png": "d5507fc08bfc213940d16ec80f30e360",
"assets/assets/icons/2.0x/icon-signout.png": "a64392d315c67a92b027d5518fd3ca1f",
"assets/assets/icons/2.0x/icon-next.png": "eece365e6f0cb5f158c51137b514bef2",
"assets/assets/icons/2.0x/icon-edit.png": "2ccbbf4fa573e62f974df0e1c72af47a",
"assets/assets/icons/2.0x/icon-social-fork.png": "4a24a06107ebead08651aff69e59c60b",
"assets/assets/icons/2.0x/icon-refresh.png": "0024cc5c503f28f4828f0ca1c147fe63",
"assets/assets/icons/2.0x/icon-copy.png": "841684c6280c1591c256df5342d3e702",
"assets/assets/icons/2.0x/icon-form-add.png": "18c7df10ac5a8f38b774ad4ec4ecac1e",
"assets/assets/icons/2.0x/icon-add.png": "556ff88faae86051ce02e4a7e5d5464b",
"assets/assets/icons/2.0x/icon-save.png": "ea43cfc595ee692cd892d16fc33545b7",
"assets/assets/icons/2.0x/icon-twitter-empty.png": "515ca6179da47e9f95a639992103e525",
"assets/assets/icons/2.0x/icon-github-empty.png": "ac3aebcd9d26ecbe4ac355b8ba546858",
"assets/assets/icons/2.0x/icon-setting.png": "26a3d34918557d92e7c58b44519e8eb1",
"assets/assets/icons/2.0x/icon-lightmode.png": "d5365a5aa922856dcbeea4b08057c1c7",
"assets/assets/icons/2.0x/icon-social-retweet.png": "c975c001ef5fe07f9371984d90abab34",
"assets/assets/icons/2.0x/icon-relationship.png": "c318d16ea89a57684ee7a1f0e586d9b1",
"assets/assets/icons/icon-checkbox-selected.png": "fa9554d5ae8dee3c03d9189603e75e56",
"assets/assets/icons/icon-dashboard.png": "002a5022f89203bba09cd522ff29e9d3",
"assets/assets/icons/icon-work.png": "554e038da2fd86b929af62805c031f0e",
"assets/assets/icons/icon-birthday.png": "46b0e9bed97b818866b0a96d7ecf4bab",
"assets/assets/icons/icon-link.png": "72f45f10bbf4aa0cda8eb9de179a25a4",
"assets/assets/icons/icon-github-active.png": "26a1d90b3d7ff51fb982c1968bea55d3",
"assets/assets/icons/icon-close-large.png": "10e801467907b52f62c6a91deac1266f",
"assets/assets/icons/icon-form-delete.png": "46012b199dc74aeaf3c5472e312b736e",
"assets/assets/icons/icon-phone.png": "eb22af074b4b7cb18d60c2bc0d2cd8fb",
"assets/assets/icons/icon-mail.png": "e8cca8f19c20788ac50b809c20963b79",
"assets/assets/icons/icon-note.png": "0055fcab0fb93a913a2021eb03462fef",
"assets/assets/icons/icon-calendar.png": "0fb2cbeaf3f9026085848fb0604092c3",
"assets/assets/icons/icon-star-filled.png": "7cde3b825fd8411b0e82c5e9683b0697",
"assets/assets/icons/icon-instagram.png": "4387727e95f653b39fcafd1502687eb7",
"assets/assets/icons/icon-social-star.png": "7cde3b825fd8411b0e82c5e9683b0697",
"assets/assets/icons/icon-label.png": "81c8f04c64a10e05793d341b9a7e23ce",
"assets/assets/icons/icon-twitter-active.png": "4387727e95f653b39fcafd1502687eb7",
"assets/assets/icons/icon-signout.png": "6ae91b7f76fdfa73f5211692c19d15d5",
"assets/assets/icons/icon-next.png": "2a96aaf723d3b4179b8c869f4dcf3198",
"assets/assets/icons/icon-edit.png": "9a723c055bae1384b94f0ffee9ea9f70",
"assets/assets/icons/icon-social-fork.png": "8897c4432a9debc16fb87277496e05e0",
"assets/assets/icons/icon-refresh.png": "9f9540caa623e82e134ea6328914fc82",
"assets/assets/icons/icon-copy.png": "f634e1d69597b2c2495c84a89940a11c",
"assets/assets/icons/icon-form-add.png": "aea7569de5314bcc1e24b24d8526cd77",
"assets/assets/icons/icon-add.png": "3850eaa5c232acac79aff154ad4c285c",
"assets/assets/icons/icon-save.png": "e295ccffa02c15d0ba7f79d654924ad0",
"assets/assets/icons/icon-twitter-empty.png": "d51fd0c832b9aa8c73bd1e1ebbe91082",
"assets/assets/icons/icon-github-empty.png": "b541903885ba8826786f4f9a8ef7dab6",
"assets/assets/icons/icon-setting.png": "e14a5426c80216666d6b486e725d238e",
"assets/assets/icons/icon-lightmode.png": "80fd6d80243008a7e7321cba0c8025a4",
"assets/assets/icons/icon-social-retweet.png": "c1542a2f29eccdc3b5eb85062b0ce89a",
"assets/assets/icons/icon-relationship.png": "3de50ff2e91a0723c6f721388decbea3",
"assets/assets/fonts/Quicksand-Bold.ttf": "3cd49fcca0fcaa042649d15bab54199e",
"assets/assets/fonts/Lato-Thin.ttf": "9a77fbaa85fa42b73e3b96399daf49c5",
"assets/assets/fonts/Lato-Bold.ttf": "85d339d916479f729938d2911b85bf1f",
"assets/assets/fonts/Lato-Black.ttf": "e631d2735799aa943d93d301abf423d2",
"assets/assets/fonts/Lato-Regular.ttf": "2d36b1a925432bae7f3c53a340868c6e",
"assets/assets/fonts/OpenSansEmoji.ttf": "172206de5cf96256c12a018b44152677",
"assets/assets/fonts/Quicksand-Medium.ttf": "75365efdb746b3e14b37b4ab21fa6ed3",
"assets/assets/fonts/Quicksand-Regular.ttf": "316c232187bac46e708fad0b5d83666f",
"assets/assets/fonts/Quicksand-SemiBold.ttf": "0ced4a3b332e6ea97d30fa137cee464f",
"assets/assets/fonts/Quicksand-Light.ttf": "188ca708e4cbbbe3837c3d904b8eeb61",
"assets/assets/fonts/Lato-Light.ttf": "2fe27d9d10cdfccb1baef28a45d5ba90",
"privacy.html": "00641ab2478b63efc0d3012afe8d144f",
"canvaskit/skwasm.js": "95f16c6690f955a45b2317496983dbe9",
"canvaskit/skwasm.wasm": "1a074e8452fe5e0d02b112e22cdcf455",
"canvaskit/chromium/canvaskit.js": "96ae916cd2d1b7320fff853ee22aebb0",
"canvaskit/chromium/canvaskit.wasm": "be0e3b33510f5b7b0cc76cc4d3e50048",
"canvaskit/canvaskit.js": "bbf39143dfd758d8d847453b120c8ebb",
"canvaskit/canvaskit.wasm": "42df12e09ecc0d5a4a34a69d7ee44314",
"canvaskit/skwasm.worker.js": "51253d3321b11ddb8d73fa8aa87d3b15"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"assets/AssetManifest.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
