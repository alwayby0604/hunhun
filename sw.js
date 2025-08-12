// 캐시 이름 정의
const CACHE_NAME = 'lunch-roulette-cache-v1';
// 캐시할 파일 목록
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/sw.js',
  'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
  'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js',
  'https://fonts.googleapis.com/css2?family=Jua&display=swap',
  // GitHub 리포지토리에 올린 아이콘과 이미지 파일 경로를 여기에 추가하세요.
  // 예: '/cb34e987-0927-4688-85f3-ffa45dfde1f1 (1).png',
  // 예: '/6f2f2bf1-a06f-4b79-b2e1-b21fb744f1c0.png'
];

// 서비스 워커 설치 이벤트
self.addEventListener('install', (event) => {
  // 캐시 저장소를 열고 모든 파일을 캐시에 추가
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache opened');
        return cache.addAll(urlsToCache);
      })
  );
});

// 서비스 워커 fetch 이벤트 (네트워크 요청 가로채기)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    // 캐시에 요청된 파일이 있는지 확인
    caches.match(event.request)
      .then((response) => {
        // 캐시에 파일이 있으면 캐시에서 제공
        if (response) {
          return response;
        }
        // 캐시에 파일이 없으면 네트워크를 통해 요청하고 가져옴
        return fetch(event.request);
      }
    )
  );
});

// 서비스 워커 활성화 이벤트 (오래된 캐시 정리)
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
