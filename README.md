
# Developer Portfolio

## 1. 프로젝트 소개

순수 HTML, CSS, JavaScript를 활용하여 제작한 반응형 개인 포트폴리오 웹사이트로, GitHub API를 연동하여 실제 저장소 목록 로딩 및 다양한 사용자 인터랙션과 상태 관리 기능 제공

## 2. 개발 환경

- HTML5
- CSS3
- JavaScript ES6+
- GitHub REST API
- GitHub Pages
- Formspree
- VS Code
- Live Server

외부 프레임워크 및 UI 라이브러리는 사용하지 않음.

## 3. 프로젝트 구조

```text
My-Webpage/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── github.js
├── images/
│   └── profile.jpg
├── README.md
└── .gitignore
```

## 4. 주요 기능

### 반응형 디자인
- 모바일, 태블릿, 데스크톱 대응
- Flexbox 및 Grid 활용

### 인터랙션
- 모바일 햄버거 메뉴
- 부드러운 스크롤
- 스크롤 탑 버튼
- 네비게이션 배경 변경
- 다크 모드
- 스크롤 애니메이션

### 폼
- 필수값 검증
- 이메일 형식 검증
- 에러 메시지 표시
- Formspree 이메일 전송

### GitHub API
- 저장소 목록 조회
- 로딩 상태
- 성공 상태
- 에러 상태
- 빈 상태
- 재시도 기능

### 보너스 기능
- GitHub 프로젝트 언어별 필터링
- Hero 타이핑 효과
- 시스템 다크 모드 감지

## 5. 주요 구현 기준

- 네비게이션 배경 변경: 스크롤 60px 이상
- 스크롤 탑 버튼: 스크롤 300px 이상
- Intersection Observer threshold: 0.2
- GitHub API: 사용자 저장소 조회
- 다크 모드: localStorage 저장

## 6. 배포 URL

https://ksdevl.github.io/my-portfolio/

## 7. 실행 방법

1. 저장소 Clone
2. VS Code로 프로젝트 열기
3. Live Server 실행

## 8. 스크린샷

### Desktop
![Desktop](images/desktop_main.png)

### Mobile
![Mobile](images/mobile_main.jpg)

### Dark Mode
![Dark Mode](images/desktop_main_dark.png)

## 9. 학습 내용

- 시맨틱 HTML 구조 설계
- CSS Flexbox 및 Grid
- 반응형 웹 디자인
- DOM 선택 및 조작
- 이벤트 처리
- ES6+ 문법
- 배열 메서드
- 비동기 처리
- REST API 연동
- 이벤트 → 상태 변경 → 화면 렌더링
