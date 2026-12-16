// src/data/rankings.ts
export interface RankingItem {
  rank: number;
  joinKey: string;
  name: string;
  logoText: string;
  logoColor: string;
  logoBg: string;
  badge: string;
  description: string;
  targetUrl: string;
}

export const RANKINGS: RankingItem[] = [
  {
    rank: 1,
    joinKey: 'ggulfile',
    name: '꿀파일',
    logoText: 'GGUL',
    logoColor: '#EA580C',
    logoBg: '#FFF7ED',
    badge: '10,000MB 무료제공 + 인증 500P',
    description: 'SNS 간편 연동 가입과 깔끔한 UI, 다양한 자료 구성을 갖춘 추천 플랫폼입니다.',
    targetUrl: 'https://www.google.com/search?q=%EA%BF%80%ED%8C%8C%EC%9D%BC',
  },
  {
    rank: 2,
    joinKey: 'geniefile',
    name: '지니파일',
    logoText: 'GINI',
    logoColor: '#0D9488',
    logoBg: '#F0FDFA',
    badge: '10,000MB 포인트 및 50% 할인',
    description: '가입 시 무료 포인트 제공과 시간대별 이벤트 및 적립 기능을 지원합니다.',
    targetUrl: 'https://www.google.com/search?q=%EC%A7%80%EB%8B%88%ED%8C%8C%EC%9D%BC',
  },
  {
    rank: 3,
    joinKey: 'bamfile',
    name: '밤파일',
    logoText: 'BAM',
    logoColor: '#4F46E5',
    logoBg: '#EEF2FF',
    badge: '신규 가입 2,000 BP 무료지급',
    description: '간편한 이용 흐름과 신규 가입 혜택 포인트를 제공하는 플랫폼입니다.',
    targetUrl: 'https://www.google.com/search?q=%EB%B0%A4%ED%8C%8C%EC%9D%BC',
  },
  {
    rank: 4,
    joinKey: 'smartfile',
    name: '스마트파일',
    logoText: 'SMART',
    logoColor: '#0284C7',
    logoBg: '#F0F9FF',
    badge: '10,000MB 무료 + 600개 무료다운',
    description: '직관적인 메뉴 구성과 기본 제공 포인트 혜택을 갖춘 서비스입니다.',
    targetUrl: 'https://www.google.com/search?q=%EC%8A%A4%EB%A7%88%ED%8A%B8%ED%8C%8C%EC%9D%BC',
  },
  {
    rank: 5,
    joinKey: 'fileis',
    name: '파일이즈',
    logoText: 'FILEIS',
    logoColor: '#7C3AED',
    logoBg: '#F5F3FF',
    badge: '10G 무료포인트 + 출근시간 모바일무료',
    description: '기본 용량 포인트 지급 및 모바일 시간대별 혜택을 운영하는 플랫폼입니다.',
    targetUrl: 'https://www.google.com/search?q=%ED%8C%8C%EC%9D%BC%EC%9D%B4%EC%A6%88',
  },
  {
    rank: 6,
    joinKey: 'filestar',
    name: '파일스타',
    logoText: 'STAR',
    logoColor: '#F52C48',
    logoBg: '#EADFE1',
    badge: '10G 포인트 즉시지급 및 이벤트 UP!',
    description: 'SNS이벤트나 전용APP의 이벤트 다양한 자료구성이 돋보이는 사이트입니다..',
    targetUrl: 'https://www.google.com/search?q=filestar',
  },
  {
    rank: 7,
    joinKey: 'filemong',
    name: '파일몽',
    logoText: 'MONG',
    logoColor: '#B45309',
    logoBg: '#FFFBEB',
    badge: '가입 즉시 무료 포인트 적립',
    description: '다양한 콘텐츠 카테고리와 기본 적립 혜택을 갖춘 비교 대상 사이트입니다.',
    targetUrl: 'https://www.google.com/search?q=%ED%8C%8C%EC%9D%BC%EB%AA%BD',
  },
];

export const RANKING_MAP: Record<string, RankingItem> = Object.fromEntries(
  RANKINGS.map((item) => [item.joinKey, item])
);
