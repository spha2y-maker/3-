export interface StudentInfo {
  school: string;
  grade: string;
  classNum: string;
  studentNum: string;
  studentName: string;
  interestField: string; // 개인 중점 탐구 영역 (예: 역사·독립운동, 전통문화, 미래과학 등)
  personalGoal: string; // 나의 탐방 목표 및 학습 다짐
}

export interface InvestigationPlan {
  mainTopic: string;
  purpose: string;
  inquiryQuestions: string[];
  methodAndSource: string;
  safetyCheck: string;
}

export interface SiteInvestigation {
  id: string;
  day: number; // 1, 2, 3, 4
  siteName: string; // e.g., '루쉰공원 (매헌 윤봉길 기념관)'
  koreanName: string;
  chineseName?: string;
  category: '역사·독립운동' | '전통·문화' | '현대·미래' | '글로벌·체험' | '외교·특강';
  summary: string;
  historicalSignificance: string; // 역사적 배경 및 의의
  mustSeePoints: string; // 핵심 볼거리 및 관람 포인트
  visitTipsAndSafety: string; // 사전 팁 & 안전 유의사항
  imageUrl: string; // base64 or web url
  imageCaption: string; // 사진 설명
  sources: string; // 참고문헌 및 출처 (쓰기 윤리 준수)
  isCompleted?: boolean;
}

export interface EssayWriting {
  title: string;
  introduction: string; // 서론: 문제 제기 및 탐방 동기
  bodyDamyang: string; // 본론 1: 담양의 '의(義)' 정신 (의병, 선비정신, 올곧은 절개)
  bodyShanghai: string; // 본론 2: 상하이의 독립운동 현장과 선열들의 희생
  conclusion: string; // 결론: 21세기 세계시민으로서 내가 실천할 '의(義)'의 자세
  keyTakeaway: string; // 핵심 한 줄 다짐
}

export interface EthicsChecklist {
  checkedSource: boolean; // 자료 출처를 정확히 표기하였는가?
  noPlagiarism: boolean; // 남의 글을 무단으로 복사·붙여넣기하지 않았는가?
  correctQuotation: boolean; // 인용 부호와 원작자명을 올바르게 사용하였는가?
  truthfulData: boolean; // 과장이나 왜곡 없이 사실에 기반하여 기록하였는가?
  pledgeSigned: boolean; // 쓰기 윤리 준수 서약에 동의하는가?
}

export interface SelfEvaluation {
  planningScore: number; // 1 to 5
  researchScore: number; // 1 to 5
  essayScore: number; // 1 to 5
  ethicsScore: number; // 1 to 5
  reflectionComment: string; // 자가 성찰 한마디
}

export interface ReportData {
  student: StudentInfo;
  plan: InvestigationPlan;
  sites: SiteInvestigation[];
  essay: EssayWriting;
  ethics: EthicsChecklist;
  evaluation: SelfEvaluation;
  submittedAt?: string;
  status: 'draft' | 'completed' | 'submitted';
}
