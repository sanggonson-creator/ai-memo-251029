import { Memo } from '@/types/memo'
import { localStorageUtils } from './localStorage'

export const sampleMemos: Memo[] = [
  {
    id: '1',
    title: '프로젝트 회의 준비',
    content:
      '# 프로젝트 킥오프 미팅\n\n**일시:** 다음 주 월요일 오전 10시\n\n## 준비사항\n\n- [x] 프로젝트 범위 정의서 작성\n- [ ] 팀원별 역할 분담\n- [ ] 일정 계획 수립\n- [ ] 필요한 리소스 정리\n\n## 참석자\n\n1. 프로젝트 매니저\n2. 개발팀 리드\n3. 디자이너\n4. QA 담당자\n\n> **중요:** 미팅 전까지 모든 문서를 공유 드라이브에 업로드해 주세요.',
    category: 'work',
    tags: ['회의', '프로젝트', '준비'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2일 전
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'React 18 새로운 기능 학습',
    content:
      '# React 18 주요 기능\n\n## 새로운 기능 목록\n\n1. **Concurrent Features** - 렌더링 우선순위 관리\n2. **Automatic Batching** - 자동 배치 처리로 성능 개선\n3. **Suspense 개선사항** - 데이터 페칭 최적화\n4. **useId Hook** - 고유 ID 생성\n5. **useDeferredValue Hook** - 낮은 우선순위 업데이트\n\n## 학습 계획\n\n```javascript\n// useId 예제\nfunction MyComponent() {\n  const id = useId();\n  return <input id={id} />;\n}\n```\n\n### 이번 주말 목표\n\n- [ ] 공식 문서 읽기\n- [ ] 간단한 예제 프로젝트 만들기\n- [ ] 블로그 정리\n\n**참고 자료:** [React 공식 문서](https://react.dev)',
    category: 'study',
    tags: ['React', '학습', '개발'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5일 전
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1일 전
  },
  {
    id: '3',
    title: '새로운 앱 아이디어: 습관 트래커',
    content:
      '# 습관 트래커 앱 💪\n\n매일 실천하고 싶은 습관들을 관리할 수 있는 앱 아이디어\n\n## 핵심 기능\n\n### 사용자 기능\n- ✅ 습관 등록 및 관리\n- ✅ 일일 체크인\n- 📊 진행 상황 시각화\n- 🔔 목표 달성 알림\n- 📈 통계 분석\n\n### 부가 기능\n- 친구와 함께 도전하기\n- 배지 및 리워드 시스템\n- 커뮤니티 공유\n\n## 기술 스택\n\n| 분야 | 기술 |\n|------|------|\n| Frontend | React Native |\n| Backend | Supabase |\n| 상태 관리 | Zustand |\n| UI | NativeWind |\n\n## 일정\n\n- **기획:** 2주\n- **개발:** 2개월\n- **테스트:** 2주\n- **출시 목표:** 3개월 후\n\n---\n\n*"작은 습관이 큰 변화를 만든다" - 제임스 클리어*',
    category: 'idea',
    tags: ['앱개발', '습관', 'React Native'],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7일 전
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3일 전
  },
  {
    id: '4',
    title: '주말 여행 계획',
    content:
      '# 제주도 여행 🌴\n\n## 일정\n\n### 토요일\n- **오전 9시:** 한라산 등반 🏔️\n- **오후 2시:** 성산일출봉 관광 🌄\n- **저녁 7시:** 흑돼지 맛집 방문 🍖\n\n### 일요일\n- **오전 10시:** 우도 관광 🚢\n- **오후 3시:** 쇼핑 및 기념품 구매 🎁\n- **저녁 6시:** 공항 이동 ✈️\n\n## 준비물 체크리스트\n\n- [ ] 등산화\n- [ ] 카메라\n- [ ] 선크림\n- [ ] 여벌 옷\n- [ ] 충전기\n\n## 맛집 리스트\n\n1. **돈사돈** - 흑돼지 전문점\n2. **올레국수** - 고기국수 맛집\n3. **성게밥** - 해산물 요리\n\n> 💡 **Tip:** 미리 예약하는 것을 추천!',
    category: 'personal',
    tags: ['여행', '제주도', '주말'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10일 전
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // 8일 전
  },
  {
    id: '5',
    title: '독서 목록',
    content:
      '# 2024 독서 목록 📚\n\n## 개발 관련\n\n| 책 제목 | 저자 | 상태 |\n|---------|------|------|\n| 클린 코드 | 로버트 C. 마틴 | 📖 읽는 중 |\n| 리팩토링 2판 | 마틴 파울러 | ⏳ 예정 |\n| 시스템 디자인 인터뷰 | 알렉스 쉬 | ⏳ 예정 |\n\n## 자기계발\n\n1. **아토믹 해빗** - 제임스 클리어\n   - *작은 습관의 힘에 대한 책*\n   - ⭐⭐⭐⭐⭐ 강력 추천!\n\n2. **데일 카네기 인간관계론**\n   - *사람과의 관계 개선*\n\n## 소설\n\n- [ ] 82년생 김지영 (조남주)\n- [ ] 미드나잇 라이브러리 (매트 헤이그)\n- [ ] 1Q84 (무라카미 하루키)\n\n---\n\n### 목표\n매월 최소 **2권** 이상 읽기! 💪',
    category: 'personal',
    tags: ['독서', '책', '자기계발'],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15일 전
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: '성능 최적화 아이디어',
    content:
      '# 웹 애플리케이션 성능 최적화 🚀\n\n## 프론트엔드 최적화\n\n### 이미지 최적화\n- **WebP 포맷** 사용\n- Lazy loading 적용\n- 적절한 이미지 크기 사용\n\n```javascript\n// Lazy loading 예제\n<img loading="lazy" src="image.webp" alt="Example" />\n```\n\n### 코드 최적화\n- ✅ 코드 스플리팅\n- ✅ 트리 쉐이킹\n- ✅ 번들 크기 분석\n- ✅ 동적 import 활용\n\n## 백엔드 최적화\n\n1. **데이터베이스**\n   - 쿼리 최적화\n   - 인덱스 활용\n   - 커넥션 풀링\n\n2. **캐싱**\n   - Redis 활용\n   - CDN 설정\n   - API 응답 캐싱\n\n3. **서버**\n   - SSR (Server-Side Rendering)\n   - 로드 밸런싱\n   - 압축 (gzip, brotli)\n\n## 모니터링 지표\n\n| 지표 | 목표 | 현재 |\n|------|------|------|\n| LCP | < 2.5s | 3.2s |\n| FID | < 100ms | 85ms |\n| CLS | < 0.1 | 0.15 |\n\n> **Core Web Vitals**를 기준으로 지속적인 모니터링 필요\n\n---\n\n**참고 자료:**\n- [web.dev](https://web.dev)\n- [MDN Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)',
    category: 'idea',
    tags: ['성능', '최적화', '웹개발'],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20일 전
    updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12일 전
  },
]

export const seedSampleData = () => {
  // 기존 데이터가 없을 때만 샘플 데이터 추가
  const existingMemos = localStorageUtils.getMemos()
  if (existingMemos.length === 0) {
    localStorageUtils.saveMemos(sampleMemos)
    console.log('Sample data seeded successfully!')
    return true
  }
  return false
}

export const clearAllData = () => {
  localStorageUtils.clearMemos()
  console.log('All data cleared!')
}

export const resetToSampleData = () => {
  localStorageUtils.saveMemos(sampleMemos)
  console.log('Data reset to sample data!')
}
