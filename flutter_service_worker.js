'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "023c4c1ee656d44f015dc1a3e9a1906a",
"assets/AssetManifest.bin.json": "f5e3d50f73915a20d960824241b3964a",
"assets/AssetManifest.json": "a3066caeb7a62fdaa56f88510ccb63c9",
"assets/assets/images/aisdi.png": "c966042fe407a10c13650454dc5e6a75",
"assets/assets/images/empty.png": "c68da6eef8c7c675e81d30005276b4b5",
"assets/assets/images/figma.png": "0590f232b7a3a786e93dabc299640512",
"assets/assets/images/fish.png": "6394459d2f11217b1343242dfe9c51f2",
"assets/assets/images/flutter.png": "cbf0d93fae4980e6d8d649f233119348",
"assets/assets/images/menu.png": "d7d9fd29104b79de6cc647c4de0f38d5",
"assets/assets/images/my_photo.jpg": "274add2dfb16d0fbbb2341ea1264b80c",
"assets/assets/images/my_photo2.png": "909a20415fbe0e78da3df85286e61f8a",
"assets/assets/images/namioty_i_drzewa.png": "c40284dd94d57eb06df9bf18969f604c",
"assets/assets/images/pap_hotels.png": "6ee6d2789deec35d5ddb51bc8523964d",
"assets/assets/images/pixels.png": "1e779cfce7f00b27270c42ab2d3c8c52",
"assets/assets/images/projects/aisdi_dijkstra.png": "38bc4f1807cce5de065df043e632c6da",
"assets/assets/images/projects/aisdi_heaps.png": "e38fc3de73270259e9c4376b7c71f920",
"assets/assets/images/projects/aisdi_pattern.png": "487c50d1f8e09f9c3da9bbf211005f41",
"assets/assets/images/projects/aisdi_sorting.png": "8720760a093f5ced245146d10059ee11",
"assets/assets/images/projects/city_homepage.jpg": "a6395288015f26c62019fc13b14f793b",
"assets/assets/images/projects/city_location.jpg": "45324fd5a26cc8fe1f64ef005212ef36",
"assets/assets/images/projects/city_main.jpg": "ecefe92ee0833cf6e6f40e06fc7f9c2d",
"assets/assets/images/projects/city_menu.jpg": "2f711a2f95ea29e8c535e5fc7d4a0e03",
"assets/assets/images/projects/matches_compatibility_basic.png": "040bd25cc0234f0d25910ab3c56e384c",
"assets/assets/images/projects/matches_compatibility_best.png": "c2c566fe752bc22a15f017b779e0e409",
"assets/assets/images/projects/matches_compatibility_starred.png": "12804552ba104e58c6c41db7cb76cc35",
"assets/assets/images/projects/matches_home.png": "3e2aa8000a7da1b7221a3114e477ff90",
"assets/assets/images/projects/matches_question_chosen.png": "7af3b164518a74db808b19dd6684fb3c",
"assets/assets/images/projects/matches_question_moving.png": "a1e2172014f1870b12ecb9410838a1c4",
"assets/assets/images/projects/matches_question_no_action.png": "fe61134389772a10c705e73002dac54b",
"assets/assets/images/projects/matches_request_in_progress.png": "db39196e5f91617f6989c8872ccef982",
"assets/assets/images/projects/matches_request_written.png": "5bc78383f2abc083f9e20934728392ed",
"assets/assets/images/projects/proi_files.png": "006d1032a44c1bea613452fb8a23f72f",
"assets/assets/images/projects/riscv_binaryfile.png": "224268c95e3e2abe2d118b6023fba41d",
"assets/assets/images/projects/riscv_code.png": "141ed4fad2da05d789e2335d0cff60bc",
"assets/assets/images/projects/riscv_colors.png": "1e779cfce7f00b27270c42ab2d3c8c52",
"assets/assets/images/projects/riscv_littleendian.png": "00b657200eb8f20549580c19f51b8fe1",
"assets/assets/images/projects/riscv_results.png": "4c4978c040af3b41666b149001a881f3",
"assets/assets/images/projects/tentstrees_game.png": "b21838d54982f10ebe27fa1bbb7430ae",
"assets/assets/images/projects/tentstrees_home.png": "8cabc91e7962f72f9ec0548e8c838dab",
"assets/assets/images/projects/tentstrees_large.png": "1095be4fec5015ed792886f68706da97",
"assets/assets/images/projects/tentstrees_level.png": "8fb610bd4360575f20c78646f944394c",
"assets/assets/images/projects/tickets_buy.png": "7fb6499a2c05c2fdbb3094c281f0d625",
"assets/assets/images/projects/tickets_csv.png": "58f712883272b6fe7960eff6012a8561",
"assets/assets/images/projects/tickets_languages.png": "a311b29d3e2302fae97439197bbe330a",
"assets/assets/images/projects/tickets_main.png": "3c073e189d674df5dc726d954c6a81a9",
"assets/assets/images/projects/x86_code.png": "9dcdba66e07dac5691c908369041b181",
"assets/assets/images/projects/x86_colorblending.png": "0ecd6c114921729ace5d384109d173e9",
"assets/assets/images/projects/x86_gdb.png": "fcd2ea52694d25e0b88550b8942a8517",
"assets/assets/images/projects/x86_registers.png": "9e133233e6d9bfbc30a4f454446ea6d4",
"assets/assets/images/projects/x86_result.png": "922d20b1ff5ffff53b38c170adb9d1cb",
"assets/assets/images/projects/x86_step1.png": "2bbe4c0ba97c78b6b828150eb82ff1c2",
"assets/assets/images/projects/x86_step2.png": "4cddbdf76f749754f112df5773d54698",
"assets/assets/images/projects/x86_step3.png": "ad7e54aaabd4299681fbe81b8bd7fda6",
"assets/assets/images/projects/x86_step4.png": "8032232b83803118975cc17f31e3f461",
"assets/assets/images/smart_city_app.png": "c60d12a99a0a0840f99227e667ea5895",
"assets/assets/images/soi.png": "8900205f0e5b0295873ee96cd4d93d2b",
"assets/assets/images/sparkles.png": "5c17c9ee82fe04e85bcc76189625e6e4",
"assets/assets/images/sparkles1.png": "0074baa4ce3edd810067ef7e6f03fc93",
"assets/assets/images/sparkles2_black.png": "f8d95be358bc6d3aea8be4547dfd1d16",
"assets/assets/images/sparkles2_white.png": "1d279801bac2d4a0c48f02c7aa4f2087",
"assets/assets/images/ticket_machine.jpg": "037b1db8714d6d568c1db88cdeaa5b41",
"assets/assets/images/turn_waste.jpg": "14db6a87f7ecc6284586086c820d4c94",
"assets/assets/images/wsi.png": "d9149274a41178211caa769bc4b6da77",
"assets/assets/images/x86.png": "e9170ad5bca424ab0bec499af44a8b79",
"assets/assets/projectsData.json": "8e45bfb83e65865ab6031ad4bc54cee9",
"assets/FontManifest.json": "674eaf3fdee511cde00e7b55edbd017c",
"assets/fonts/DMMono-Italic.ttf": "596eeeac2092da3b9552929a634c7283",
"assets/fonts/DMMono-Medium.ttf": "e0b4b36de3605fff15634209b7015425",
"assets/fonts/DMMono-Regular.ttf": "c6d78233d13e36d83688ac5e6ee0927a",
"assets/fonts/DMSerifText-Italic.ttf": "48d9b180aa132af0fe0d8ad1d5f8184d",
"assets/fonts/DMSerifText-Regular.ttf": "26a61f86766bef242af31d725837a52a",
"assets/fonts/MaterialIcons-Regular.otf": "2709ce4a16ffa913de7175781fd88b8b",
"assets/NOTICES": "b89f389b9a5e721226a38c6d77d6d889",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "f2163b9d4e6f1ea52063f498c8878bb9",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/shaders/ink_sparkle.frag": "4096b5150bac93c41cbc9b45276bd90f",
"canvaskit/canvaskit.js": "eb8797020acdbdf96a12fb0405582c1b",
"canvaskit/canvaskit.wasm": "73584c1a3367e3eaf757647a8f5c5989",
"canvaskit/chromium/canvaskit.js": "0ae8bbcc58155679458a0f7a00f66873",
"canvaskit/chromium/canvaskit.wasm": "143af6ff368f9cd21c863bfa4274c406",
"canvaskit/skwasm.js": "87063acf45c5e1ab9565dcf06b0c18b8",
"canvaskit/skwasm.wasm": "2fc47c0a0c3c7af8542b601634fe9674",
"canvaskit/skwasm.worker.js": "bfb704a6c714a75da9ef320991e88b03",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "59a12ab9d00ae8f8096fffc417b6e84f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "b3dc1734d46b46ceded29e39a17d9e02",
"/": "b3dc1734d46b46ceded29e39a17d9e02",
"main.dart.js": "25dfe7bcf0b0e81e57d7254f5d74970f",
"manifest.json": "9489fd5631ba1e20b033acee24aa6a18",
"version.json": "4a929f2568d197014524916302da967c"};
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
